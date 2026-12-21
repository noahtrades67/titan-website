import { after } from "next/server";
import {
  HONEYPOT_FIELD,
  validateAuditRequest,
  type AuditRequest,
  type AuditResponse,
} from "@/lib/audit-request";

const MAX_BODY_LENGTH = 10_000;
const WEBHOOK_TIMEOUT_MS = 8_000;

type AuditSubmission = AuditRequest & { id: string; receivedAt: string };

function reply(body: AuditResponse, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

async function forwardToWebhook(url: string, submission: AuditSubmission) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "audit_request.webhook_failed",
        id: submission.id,
        message: error instanceof Error ? error.message : String(error),
      }),
    );
  }
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_LENGTH) {
    return reply({ ok: false, error: "The request is too large." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply({ ok: false, error: "Send the request as JSON." }, 400);
  }

  const result = validateAuditRequest(body);
  if (!result.ok) {
    return reply(
      {
        ok: false,
        error: "Check the highlighted fields and try again.",
        fields: result.errors,
      },
      400,
    );
  }

  const { email, domain } = result.data;

  // Bots get the normal success response so they have no signal to adapt to.
  if ((body as Record<string, unknown>)[HONEYPOT_FIELD]) {
    console.info(JSON.stringify({ event: "audit_request.spam", domain }));
    return reply({ ok: true, email, domain }, 200);
  }

  const submission: AuditSubmission = {
    id: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
    ...result.data,
  };
  console.info(
    JSON.stringify({ event: "audit_request.received", ...submission }),
  );

  const webhookUrl = process.env.AUDIT_WEBHOOK_URL;
  if (webhookUrl) after(() => forwardToWebhook(webhookUrl, submission));

  return reply({ ok: true, email, domain }, 200);
}

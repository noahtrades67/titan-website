export const NOTE_MAX_LENGTH = 500;
const EMAIL_MAX_LENGTH = 254;
const WEBSITE_MAX_LENGTH = 500;

/** Hidden form field. People never see it, so any value means a bot filled it. */
export const HONEYPOT_FIELD = "referral_code";

export type AuditField = "email" | "website" | "note";
export type AuditFieldErrors = Partial<Record<AuditField, string>>;

export type AuditRequest = {
  email: string;
  website: string;
  domain: string;
  note?: string;
};

export type AuditValidation =
  | { ok: true; data: AuditRequest }
  | { ok: false; errors: AuditFieldErrors };

export type AuditResponse =
  | { ok: true; email: string; domain: string }
  | { ok: false; error: string; fields?: AuditFieldErrors };

const LABEL = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/;
const TLD = /^([a-z]{2,63}|xn--[a-z0-9-]{2,59})$/;

function isPublicHostname(hostname: string) {
  const labels = hostname.split(".");
  return (
    hostname.length <= 253 &&
    labels.length >= 2 &&
    labels.every((label) => LABEL.test(label)) &&
    TLD.test(labels[labels.length - 1])
  );
}

export function normalizeEmail(input: string): string | null {
  const email = input.trim();
  const at = email.lastIndexOf("@");
  if (at < 1 || email.length > EMAIL_MAX_LENGTH) return null;

  const local = email.slice(0, at);
  const domain = email.slice(at + 1).toLowerCase();
  const localIsValid =
    local.length <= 64 &&
    /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(local) &&
    !/^\.|\.\.|\.$/.test(local);

  return localIsValid && isPublicHostname(domain) ? `${local}@${domain}` : null;
}

export function normalizeWebsite(
  input: string,
): { website: string; domain: string } | null {
  const value = input.trim();
  if (!value || value.length > WEBSITE_MAX_LENGTH || /\s/.test(value)) {
    return null;
  }

  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(value);
  let url: URL;
  try {
    url = new URL(hasScheme ? value : `https://${value}`);
  } catch {
    return null;
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  // An email address pasted here parses as a URL with a username.
  if (url.username || url.password) return null;
  if (!isPublicHostname(url.hostname)) return null;

  url.hash = "";
  return { website: url.href, domain: url.hostname.replace(/^www\./, "") };
}

export function validateAuditRequest(input: unknown): AuditValidation {
  const fields = (
    input !== null && typeof input === "object" ? input : {}
  ) as Record<string, unknown>;
  const text = (key: AuditField) => {
    const value = fields[key];
    return typeof value === "string" ? value.trim() : "";
  };

  const errors: AuditFieldErrors = {};

  const email = normalizeEmail(text("email"));
  if (!email) {
    errors.email = text("email")
      ? "Enter a full email address, such as name@company.com."
      : "Enter your work email.";
  }

  const site = normalizeWebsite(text("website"));
  if (!site) {
    errors.website = text("website")
      ? "Enter a public website address, such as company.com."
      : "Enter your website address.";
  }

  const note = text("note");
  if (note.length > NOTE_MAX_LENGTH) {
    errors.note = `Keep this under ${NOTE_MAX_LENGTH} characters.`;
  }

  if (!email || !site || errors.note) return { ok: false, errors };
  return { ok: true, data: { email, ...site, ...(note && { note }) } };
}

# Titan website

One-page site for Titan, an Answer Engine Optimization (AEO) agency. Next.js App Router, TypeScript and Tailwind CSS.

## Develop

```bash
npm install
npm run dev
```

Before you push: `npm run lint`, `npm run typecheck` and `npm run build`.

## Deploy

Import the repository in Vercel and keep the detected Next.js settings. No environment variables are required.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for metadata, the sitemap and structured data. Defaults to the Vercel production domain. |
| `AUDIT_WEBHOOK_URL` | Receives each valid audit request as a JSON `POST`. |

## Illustrative content

The hero answers live in `src/lib/answer-examples.ts` and the services explorer in `src/lib/pillars.ts`. Both use placeholder companies and text we wrote. The explorer follows Company C from the maintenance example, so change them together.

## Audit requests

The form posts to `POST /api/audit-request` (`src/app/api/audit-request/route.ts`). Each valid request is written to the function logs as one JSON line with `"event":"audit_request.received"`.

Vercel keeps runtime logs for a limited time, so set `AUDIT_WEBHOOK_URL` before you send traffic to the site. The webhook receives:

```json
{
  "id": "uuid",
  "receivedAt": "2026-01-01T00:00:00.000Z",
  "email": "name@company.com",
  "website": "https://company.com/",
  "domain": "company.com",
  "note": "optional"
}
```

A failed webhook call is logged as `audit_request.webhook_failed` with the same `id`. It does not affect the visitor.

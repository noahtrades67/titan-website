function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL).origin;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const site = {
  name: "Titan",
  url: resolveSiteUrl(),
  title: "Titan | Answer Engine Optimization (AEO) agency",
  description:
    "Titan is a B2B Answer Engine Optimization agency. We audit and improve how ChatGPT, Claude, Perplexity, Grok and Google AI Overviews describe, cite and recommend your business.",
};

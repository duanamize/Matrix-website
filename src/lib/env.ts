// Single place where environment variables are read.

function trimSlash(url: string) {
  return url.replace(/\/+$/, "");
}

/** Public origin of the site, without a trailing slash. */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return trimSlash(explicit);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${trimSlash(vercel)}`;
  return "http://localhost:3000";
}

export type EmailEnv = { apiKey: string; to: string; from: string };

/** Email settings, or null when delivery is not configured. Server only. */
export function emailEnv(): EmailEnv | null {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  return apiKey && to && from ? { apiKey, to, from } : null;
}

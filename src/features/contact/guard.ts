// Abuse controls for the enquiry form: a honeypot, a minimum fill time and a rate limit.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 3000;
const MAX_TRACKED = 5000;

// shortcut: per-instance memory, so limits are not shared across serverless instances;
// move to a shared store (e.g. Upstash Redis) if the form sees sustained abuse.
const hits = new Map<string, number[]>();

/** Records an attempt and reports whether this key is over the limit. */
export function isRateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.delete(key);
  hits.set(key, recent);
  if (hits.size > MAX_TRACKED) hits.delete(hits.keys().next().value!);
  return recent.length > MAX_PER_WINDOW;
}

/** True when the hidden field, which people never see, has been filled in. */
export function honeypotFilled(form: FormData): boolean {
  return String(form.get("website") ?? "") !== "";
}

/**
 * True when a complete form was filled faster than a person could type it. The elapsed time is
 * measured in the browser, so a visitor without JavaScript sends none and is not penalised.
 */
export function filledTooFast(form: FormData): boolean {
  const elapsed = form.get("elapsed");
  if (elapsed === null || elapsed === "") return false;
  const ms = Number(elapsed);
  return !Number.isFinite(ms) || ms < MIN_FILL_MS;
}

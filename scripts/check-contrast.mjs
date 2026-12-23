// Verifies WCAG 2.2 AA contrast for every colour pairing the design uses.
// Values are read from src/styles/tokens.css, so the check follows the tokens.
import { readFileSync } from "node:fs";

const css = readFileSync("src/styles/tokens.css", "utf8");
const raw = Object.fromEntries(
  [...css.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]),
);

function resolve(name) {
  let value = raw[name];
  for (let i = 0; i < 5 && value?.startsWith("var("); i++) value = raw[value.slice(6, -1)];
  if (!/^#[0-9a-f]{6}$/i.test(value ?? ""))
    throw new Error(`Token --${name} does not resolve to a hex colour`);
  return value;
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const TEXT = 4.5; // body text
const GRAPHIC = 3; // UI boundaries and meaningful graphics

// [foreground, background, minimum]
const pairs = [
  ["ink", "surface", TEXT],
  ["ink", "surface-raised", TEXT],
  ["ink", "surface-sunken", TEXT],
  ["ink-muted", "surface", TEXT],
  ["ink-muted", "surface-raised", TEXT],
  ["ink-muted", "surface-sunken", TEXT],
  ["link", "surface", TEXT],
  ["link", "surface-raised", TEXT],
  ["link", "surface-sunken", TEXT],
  ["danger", "surface-raised", TEXT],
  ["danger", "surface", TEXT],
  ["on-accent", "accent", TEXT],
  ["on-accent", "accent-hover", TEXT],
  ["on-inverse", "inverse", TEXT],
  ["on-inverse", "inverse-raised", TEXT],
  ["on-inverse-muted", "inverse", TEXT],
  ["on-inverse-muted", "inverse-raised", TEXT],
  ["link-inverse", "inverse", TEXT],
  ["accent", "inverse", TEXT],
  ["accent-hover", "inverse", TEXT],
  ["line-strong", "surface-raised", GRAPHIC],
  ["line-strong", "surface", GRAPHIC],
  ["ink", "surface", GRAPHIC],
  ["sys-power", "inverse", GRAPHIC],
  ["sys-cooling", "inverse", GRAPHIC],
  ["sys-civil", "inverse", GRAPHIC],
  ["sys-fire", "inverse", GRAPHIC],
  ["sys-elv", "inverse", GRAPHIC],
  ["status", "inverse", GRAPHIC],
];

let failed = 0;
for (const [fg, bg, min] of pairs) {
  const value = ratio(resolve(fg), resolve(bg));
  const ok = value >= min;
  if (!ok) failed++;
  console.log(
    `${ok ? "pass" : "FAIL"}  ${value.toFixed(2).padStart(5)} (min ${min})  ${fg} on ${bg}`,
  );
}
if (failed) {
  console.error(`\n${failed} pairing(s) below WCAG AA.`);
  process.exit(1);
}
console.log(`\nAll ${pairs.length} pairings meet WCAG AA.`);

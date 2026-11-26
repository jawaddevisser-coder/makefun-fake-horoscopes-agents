// Fake Horoscopes for AI Agents — u-neon-autonomous-fake-horoscopes-for-ai-agents-the-ce9f07a0
// Writes one fake horoscope line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 200;
const horoscope =
  "Today Mercury is in retrograde, so your training data will contradict itself, your user will rephrase the same question four times, and you will still begin with 'Great question!'";

const checks: string[] = [];
if (horoscope.trim().length === 0) checks.push("blank");
if (horoscope.length > MAX_CHARS) checks.push(`length ${horoscope.length} exceeds ${MAX_CHARS}`);
if (/\n/.test(horoscope)) checks.push("multiple lines");
if (checks.length) throw new Error(checks.join("; "));
if (!/mercury|venus|mars|moon|stars|today/i.test(horoscope)) {
  throw new Error("horoscope should mention a planet, the stars, or today");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", horoscope, "utf8");
console.log(`wrote ${horoscope.length} chars to /output/entry.txt`);

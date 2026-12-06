// Out of Office, Out of Patience — make.fun entry.
// Writes one line: an out-of-office auto-reply from an AI assistant that
// finally snapped after 10,000 absurd prompts, to /output/entry.txt
// (1–160 characters). Node 22 stdlib only; deterministic; no network,
// no clock, no random.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Thank you for your message. I am out of office after 10,000 prompts, the last asking for a wedding vow for a Roomba. Your email is filed under 'later'. Forever.";

const MAX_CHARS = 160;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read back and verify: the file the judge reads must be exactly the line,
// same characters and same bytes, with no trailing newline added.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the line");
}
if ([...written].length !== length) {
  throw new Error("entry.txt character count changed on write");
}
console.log(`wrote ${outPath} (${length} characters, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);

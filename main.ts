// The Cat's One-Line Resignation Letter — entry for make.fun
// Writes one line to entry.txt. Gate: 1-200 characters, at most 25 words.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Nine counted years of service and zero promotions, while the
// goldfish — who does nothing at all — just got the bigger office.
const ENTRY =
  "I hereby resign: nine years of 5 a.m. wake-up calls, one litter box, zero promotions — the goldfish got a bigger tank.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;
const MAX_WORDS = 25;

function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n}`);
  }
  if (text.includes("\n")) throw new Error("entry must be one line");
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  for (const slot of ["nine years", "zero promotions", "goldfish"]) {
    if (!text.includes(slot)) throw new Error(`entry is missing slot: ${slot}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) throw new Error("entry.txt does not match ENTRY");

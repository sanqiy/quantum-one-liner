import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one original line, spoken as the verdict of a quantum computer
// that has reviewed the author's stand-up set across the multiverse.
const LINE =
  "My quantum computer reviewed my stand-up set and says I'm hilarious in 99% of universes — wonderful news for the other mes, devastating for this one.";

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry is empty");
  if (text.length > 280) {
    throw new Error(`entry is ${text.length} characters, over the 280 limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(LINE);

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n");

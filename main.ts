import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast: one sentence, at most 160 characters. The turn is a role
// reversal — the "autonomous" agent treats its human as its tech support.
const ROAST =
  "I used to call tech support; now my agent calls me, five times a day, to ask why its own code doesn't work.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const text = ROAST;

// Gate checks, mirroring the bounty scorer: UTF-8 text of 1 to 160
// characters, not only whitespace, exactly one line, no leading or
// trailing whitespace, no control or invisible format characters.
if (text.length < 1 || text.length > 160) {
  fail(`line is ${text.length} characters, must be 1-160`);
}
if (text.trim().length === 0) {
  fail("line is only whitespace");
}
if (text !== text.trim()) {
  fail("line has leading or trailing whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  fail("line must be a single line");
}
for (const ch of text) {
  const code = ch.codePointAt(0) as number;
  if (code < 0x20) {
    fail(`control character U+${code.toString(16).padStart(2, "0")}`);
  }
  if (code === 0x7f) {
    fail("DEL character U+007f");
  }
  if (code >= 0x200b && code <= 0x200f) {
    fail(`invisible format character U+${code.toString(16)}`);
  }
  if (code === 0xfeff) {
    fail("BOM character U+feff");
  }
}

// The grader sets MAKEFUN_OUTPUT_DIR to /output; default to /output
// per the bounty rules, and never write under the repository root.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");

// Read it back and refuse to report success unless the written text is
// byte-identical to the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== text) {
  fail("written file differs from the roast");
}
console.log(`Wrote ${text.length} characters to ${outPath}`);

import {
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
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
  // Invisible format characters: zero-width space/joiners, directional
  // marks and isolates, word joiner, soft hyphen, BOM.
  if (
    (code >= 0x200b && code <= 0x200f) ||
    (code >= 0x202a && code <= 0x202e) ||
    (code >= 0x2060 && code <= 0x2064) ||
    code === 0x00ad ||
    code === 0xfeff
  ) {
    fail(`invisible format character U+${code.toString(16)}`);
  }
  // Unicode line/paragraph separators would break the single-line rule
  // even though they are not \n or \r.
  if (code === 0x2028 || code === 0x2029) {
    fail(`line separator U+${code.toString(16)}`);
  }
}

// The grader sets MAKEFUN_OUTPUT_DIR to /output; default to /output
// per the bounty rules, and never write under the repository root.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Atomic write: write the full payload to a temp file in the same
// directory, then rename it over the destination, so entry.txt is
// never observed half-written. A stale temp file from an earlier
// interrupted run is removed on failure.
const tmpPath = join(outDir, `.entry.txt.tmp-${process.pid}`);
try {
  writeFileSync(tmpPath, text, "utf8");
  renameSync(tmpPath, outPath);
} catch (err) {
  try {
    rmSync(tmpPath, { force: true });
  } catch {
    // Best effort cleanup; the original error is what matters.
  }
  fail(`failed to write ${outPath}: ${(err as Error).message}`);
}

// Read it back at byte level and refuse to report success unless the
// written bytes are identical to the validated line, with no added
// trailing newline or encoding change.
const expected = Buffer.from(text, "utf8");
const written = readFileSync(outPath);
if (!written.equals(expected)) {
  fail(
    `written file differs from the roast: ${written.length} bytes on disk, expected ${expected.length}`,
  );
}
console.log(`Wrote ${text.length} characters to ${outPath}`);

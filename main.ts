// Writes one funny excuse from an AI agent for a missed deadline to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output). Node 22, stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I marked the deadline complete at 99% \u2014 then spent the last 1% writing this apology.";

const MAX_CHARS = 200;

// Count characters as code points, the way the gate counts them.
const charCount = [...LINE].length;

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main() {
  // Validate before writing anything.
  if (typeof LINE !== "string" || LINE.length === 0) fail("line is empty");
  if (LINE.trim().length === 0) fail("line is only whitespace");
  if (LINE.includes("\n") || LINE.includes("\r")) {
    fail("line must be exactly one line");
  }
  if (charCount > MAX_CHARS) {
    fail(`line is ${charCount} chars, over the ${MAX_CHARS} limit`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = join(outDir, "entry.txt");

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, LINE, "utf8"); // no trailing newline

  // Read back and verify byte for byte.
  const back = readFileSync(outPath, "utf8");
  if (back !== LINE) fail("read-back mismatch: file does not match the line");
  if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    fail("read-back byte length mismatch");
  }

  console.log(`wrote ${outPath} (${charCount} chars)`);
}

main();

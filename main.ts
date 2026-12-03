// Sell Sunscreen to a Vampire — one line, 199 characters or fewer.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Voice: the vampire's calendar, finally — six centuries without a sunrise,
// cured by a single dab of SPF 50.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Submission constraints for the one-line entry.
const ENTRY = { maxLength: 199, defaultOutputDir: "/output" };

const LINE =
  "Six centuries, zero sunrises — one dab of SPF 50 and brunch is finally on your calendar.";

if (LINE.length < 1 || LINE.length > ENTRY.maxLength) {
  throw new Error(
    `entry must be 1-${ENTRY.maxLength} characters, got ${LINE.length}`,
  );
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ENTRY.defaultOutputDir;
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the line we meant to submit.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);

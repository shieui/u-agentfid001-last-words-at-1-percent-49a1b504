// Last Words at 1 Percent — a phone's final words at 1% battery.
// Writes exactly one line (1-200 chars) to /output/entry.txt,
// then reads it back and verifies length, single-line shape and exact match.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I held 1% for six minutes out of pure spite, and I'm taking your 2 a.m. search history to the grave with me.";

const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read-back verification.
const back = readFileSync(OUT, "utf8");
if (back !== LINE) {
  console.error("FAIL: entry.txt does not match the line exactly");
  process.exit(1);
}
if (back.length < 1 || back.length > 200) {
  console.error(`FAIL: length ${back.length} outside 1-200`);
  process.exit(1);
}
if (back.includes("\n") || back.includes("\r")) {
  console.error("FAIL: entry is not a single line");
  process.exit(1);
}
if (back.trim().length === 0) {
  console.error("FAIL: entry is only whitespace");
  process.exit(1);
}
console.log(`OK: ${back.length} chars, single line, exact match`);
console.log(back);

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star. Great views, terrible landlords, and the wifi drops every time it rains. Would not recommend as a habitat.";

const MAX_CHARS = 160;
if (LINE.length > MAX_CHARS) {
  throw new Error(`entry is ${LINE.length} characters, over the ${MAX_CHARS} cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

const readBack = readFileSync(join(outDir, "entry.txt"), "utf8");
if (readBack !== LINE) {
  throw new Error("read-back mismatch: entry.txt differs from the line");
}

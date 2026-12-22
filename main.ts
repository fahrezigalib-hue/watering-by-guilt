import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Annual review: watering remains 'whenever guilt strikes,' sunlight access is excellent, and despite two near-death droughts, management shows surprising growth.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, `${line}\n`, "utf8");
console.log(`Wrote ${line.length} characters to ${entryPath}`);

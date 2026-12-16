// The Funniest One-Line Text From Your Cat at 3 A.M.
// Writes exactly one line to entry.txt in the output directory.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "i threw up on your pillow, not the floor. the floor didn't ignore me all night.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, text + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);

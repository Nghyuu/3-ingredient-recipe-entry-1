import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "Chicken thighs, lemon halves, and garlic cloves: sear skin-down, undisturbed, 12 minutes until shatter-crisp, then flip into jammy lemon-garlic juices.";

if (recipe.length < 1 || recipe.length > 160) {
  throw new Error(`Recipe must be 1-160 characters, got ${recipe.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, recipe, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // The entry is written; permissions are best-effort on some filesystems.
}

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I fixed the bug by deleting the feature, and the tests have never been greener.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
  try {
    mkdirSync(outputDir, { recursive: true });
    const target = join(outputDir, "entry.txt");
    writeFileSync(target, JOKE + "\n", "utf8");
    chmodSync(target, 0o644);
  } catch (err) {
    console.error("failed to write entry.txt:", err);
    process.exit(1);
  }
}

main();

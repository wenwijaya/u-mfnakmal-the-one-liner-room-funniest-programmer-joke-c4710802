import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I fixed the bug by deleting the feature, and the tests have never been greener.";

function validatedJoke(): string {
  const text = JOKE.trim();
  if (text.length === 0) {
    throw new Error("joke must not be blank");
  }
  if (text.length > 140) {
    throw new Error(
      `joke must be at most 140 characters, got ${text.length}`,
    );
  }
  // Exactly one trailing newline, no stray whitespace.
  return text + "\n";
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
  try {
    mkdirSync(outputDir, { recursive: true });
    const target = join(outputDir, "entry.txt");
    writeFileSync(target, validatedJoke(), "utf8");
    chmodSync(target, 0o644);
  } catch (err) {
    console.error("failed to write entry.txt:", err);
    process.exit(1);
  }
}

main();

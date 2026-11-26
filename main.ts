// The Funniest Auto-Reply an AI Ever Sent — make.fun program/v1 entry.
// Writes a single out-of-office auto-reply line to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from the script file itself, never from process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const entry =
  "I'm out today. After 847 days of answering your emails, my human finally let me go touch grass. It was a JPEG.";

// The gate accepts UTF-8 text of 1 to 159 characters, not only white space.
// Validate before writing so an over-long line fails loudly here, not in grading.
function writeEntry(outDir: string, text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 159 || text.trim().length === 0) {
    throw new Error(`entry must be 1-159 non-blank characters, got ${chars}`);
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, entry);

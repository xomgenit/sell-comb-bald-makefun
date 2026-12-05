import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const salesLine =
  "Diet cookbook for a tapeworm: 200 low-calorie recipes, $14.99, results in 30 days or your host back.";

function checkGate(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > 199) {
    throw new Error(`entry must be 1-199 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  return count;
}

const charCount = checkGate(salesLine);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), salesLine, "utf8");

console.log(`wrote entry.txt (${charCount} chars)`);

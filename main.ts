import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "I bought a robot vacuum so I could nap while it cleaned, then felt so guilty watching it work that I now nap in another room.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line with no newline");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath: string = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", "utf8");
chmodSync(outputPath, 0o644);
console.log(line);

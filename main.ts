import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry =
  "3%, brightness at 100%, delivery map refreshed 31 times. I cannot convert your optimism into electricity.";

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

const words = entry.trim().split(/\s+/).filter(Boolean);
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`Entry must be 1..200 characters; got ${entry.length}.`);
}
if (words.length > 25) {
  throw new Error(`Entry must be at most 25 words; got ${words.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry, "utf8");

console.log(entry);
console.log(`Words: ${words.length}; characters: ${entry.length}`);

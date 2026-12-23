import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One sentence, in the voice of a phone about to die at 3% battery.
const entry =
  "I'm at 3%, my brightness is a rumor, Maps is guessing, and if I die, blame the group chat's 47 photos of someone's lunch.";

// Gate guard: one sentence, and the 3% battery must be named in the line.
if (!entry.includes("3%") || entry.includes("\n")) {
  throw new Error("Entry must be one line naming the 3% battery.");
}
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${entry.length}.`);
}

const outputPath = "/output/entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entry, "utf8");
} catch {
  // Local runs without a writable /output fall back to the working directory.
  writeFileSync("./entry.txt", entry, "utf8");
}

console.log(entry);
console.log(`(${entry.length} characters)`);

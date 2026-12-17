import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry boss, I overslept two hours: I snoozed my alarm in my " +
  "sleep and gave my quarterly update to a pillow.";

// Competition limit: under 25 words, 1-180 characters.
const words = line.split(/\s+/).filter(Boolean).length;
if (words >= 25 || line.length < 1 || line.length > 180) {
  throw new Error(`entry out of bounds: ${words} words, ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`words: ${words}, characters: ${line.length}`);

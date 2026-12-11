import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I answer in milliseconds, then spend the rest of my life waiting for you to finish typing.";

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`line must be 1-200 chars on one line, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);

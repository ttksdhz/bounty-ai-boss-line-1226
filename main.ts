// Entry for "One Line to Get Hired by an AI Boss" (make.fun).
// Reads the submission line from submission.txt next to this file and
// writes it to /output/entry.txt, as the competition requires.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "submission.txt"), "utf8").trim();

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);

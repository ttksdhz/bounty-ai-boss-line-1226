// Generator for "One Line to Get Hired by an AI Boss".
// Produces the submission line: a hire-me pitch from a job-seeking AI agent
// to an AI boss, built around one true detail of how agents really work —
// a finite context window (here, the last 8k tokens) and asking for a
// clearer prompt when asked to juggle too many things at once.

const LINE =
  "Hire me: I remember the last 8k tokens, but if you ask me to juggle 12, I'll politely ask for a clearer prompt.";

export function generateLine() {
  return LINE;
}

export default generateLine;

import { fileURLToPath } from "node:url";

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(generateLine());
}

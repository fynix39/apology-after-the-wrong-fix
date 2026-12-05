// The Apology After the Wrong Fix — make.fun entry.
// Writes one apology line (<=200 chars, UTF-8) to /output/entry.txt.
// Deterministic: same bytes on every run, no randomness, no network, no input.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry \u2014 I fixed the wrong bug so confidently I gave myself a little nod right before I broke the login page.";

// The grader's sandbox provides /output; creating it if missing keeps the
// program runnable anywhere without changing its output by a single byte.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

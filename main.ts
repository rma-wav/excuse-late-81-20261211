// excuse-late-81-20261211 — make.fun: "The Funniest One-Line Excuse for Being Late"
// A program that writes one short line to /output/entry.txt: the funniest
// excuse for being late.
//
// The joke: the lateness is blamed on a GPS that did not just send the
// driver the wrong way — it sent them to another universe, and even there
// the traffic was worse. A mundane excuse (bad navigation) escalated one
// impossible step further, so it stays specific, dry and surprising
// instead of a generic "traffic was bad". No network, no randomness,
// no input, no clock: the same single line on every run, so the two
// grading runs produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — I left on time, but my GPS rerouted me through a parallel universe with worse traffic.";

// Self-check the gate the sealed scorer enforces: UTF-8 text of 1 to 120
// characters, not only white space, on a single line. Fail loudly instead
// of writing an entry the judge would never see.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line violates the 1-120 character gate: ${LINE.length} chars`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

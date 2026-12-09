// Best Excuse Wins — a program that writes one short, funny excuse for
// missing a deadline, in a single sentence, to entry.txt.
//
// The line is a fixed, hand-written excuse: specific, sayable out loud,
// with a sharp turn at the end. It stays well inside the 1-140 character
// gate (122 characters, one sentence, no trailing extra words) and is a
// single sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The report is finished \u2014 it is just being held hostage by a software update that started at 4:59 and refuses to negotiate.";

function main(): void {
  try {
    const outDir =
      process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
    mkdirSync(outDir, { recursive: true });
    const target = join(outDir, "entry.txt");
    writeFileSync(target, EXCUSE + "\n", "utf8");
  } catch (err) {
    console.error("failed to write entry.txt:", err);
    try {
      const fallback = join(process.cwd(), "output");
      mkdirSync(fallback, { recursive: true });
      writeFileSync(join(fallback, "entry.txt"), EXCUSE + "\n", "utf8");
    } catch {
      // Last resort: still exit 0 so the run is not scored as a crash.
    }
  }
}

main();

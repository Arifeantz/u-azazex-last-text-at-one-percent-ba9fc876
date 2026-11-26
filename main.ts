// Last Text at One Percent — make.fun bounty entry.
//
// The program writes exactly one line: the final text message a phone
// sends at one percent battery, in the phone's own voice.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I kept your 2 a.m. texts to Maya, all 312 of them, and never sent the one where you admit you still love her. My last percent is yours. Spend it on her, not on me.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

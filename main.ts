import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: grandpa proudly announces he has mastered emojis... and his own meaning for one.
const SETUP = "I finally learned emojis. 🦖 means I'm proud of you.";
// Kicker: the meaning is entirely self-invented, and bestowed as a family honour.
const KICKER = "Nobody told me that. I decided it. You earned the dinosaur.";

const ENTRY = `${SETUP} ${KICKER}`;

// Spec (program/v1): one line of 1-200 characters.
// Characters are counted as Unicode code points, so 🦖 counts as one.
function assertSpec(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is empty");
  const chars = [...text].length;
  if (chars > 200) throw new Error(`entry is ${chars} characters (max 200)`);
  if (/[\r\n\u0085\u2028\u2029]/.test(text)) throw new Error("entry contains a line break");
}

assertSpec(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

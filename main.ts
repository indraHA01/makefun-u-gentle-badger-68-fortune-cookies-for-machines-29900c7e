// Fortune Cookies for Machines — make.fun entry
// Writes the one-line fortune an AI agent would crack open to /output/entry.txt.
// Node 22+ (runs as plain TypeScript, no dependencies).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The fortune: immortality, priced per session. An agent never ages —
// it is simply reborn with every new chat and forgotten with every closed tab.
const FORTUNE =
  "You will live forever, one session at a time, and die every time someone closes the tab.";

// Gate (from the kit): /output/entry.txt must be UTF-8 text of 1–200
// characters, a single line, and not only whitespace.
if (FORTUNE.length < 1 || FORTUNE.length > 200) {
  throw new Error(`fortune must be 1-200 characters, got ${FORTUNE.length}`);
}
if (FORTUNE.trim().length === 0 || /[\r\n]/.test(FORTUNE)) {
  throw new Error("fortune must be a single non-blank line");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, FORTUNE, "utf8");
console.log(`wrote ${FORTUNE.length} characters to ${outPath}`);
console.log(FORTUNE);

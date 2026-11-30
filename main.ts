import { writeFileSync, mkdirSync } from "node:fs";

// One Word for Monday — entry: "Moonday".
// Monday comes from Old English "Moon's day": Moonday is the most natural
// day-name replacement — a real day name (moon + day), easy to say, memorable
// after once, and it slides into every Monday sentence unchanged.
const ENTRY = "Moonday";

// Gate (RULES.txt): entry.txt must be UTF-8 text of 1 to 20 characters,
// not only white space. Refuse to write an entry that would fail the gate.
if (ENTRY.length < 1 || ENTRY.length > 20 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the 1-20 char gate: ${JSON.stringify(ENTRY)}`);
}
if (/\s/.test(ENTRY)) {
  throw new Error(`entry must be a single word with no spaces: ${JSON.stringify(ENTRY)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

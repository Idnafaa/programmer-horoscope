// Funniest One-Line Programmer Horoscope
//
// Entry for the make.fun bounty of the same name. The program writes one
// single line — a horoscope forecast for a programmer, in confident
// astrological voice — to /output/entry.txt, where the contest's sealed
// gate checks it is UTF-8 text of 1 to 159 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The winning line, picked from the ten candidates scored in CANDIDATES.md
// against the published judge brief: it opens like a genuine horoscope
// (Venus, alignment, a forecast for the week), stays in second person, and
// lands on a truth that stings — the temporary fix from March returning on
// a 3 a.m. on-call page, exactly as its author swore it never would need to.
const FORECAST =
  "Venus aligns with your on-call rota this week: a 3 a.m. page will reveal " +
  "the bug is the 'temporary' fix you shipped in March and swore you'd revisit.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, FORECAST + "\n", "utf8");
}

main();

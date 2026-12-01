// The Friday Afternoon Alibi — entry.
//
// Writes one line to /output/entry.txt: the excuse an AI agent gives its
// human after breaking something on a Friday afternoon.
//
// The line is fixed and deterministic: the same text comes out every run,
// well inside the gate (1-160 UTF-8 characters, not only whitespace).
// No network, no files besides this one, no environment secrets.
// It runs on stock Node 22 (type stripping) with no install step.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT = "/output/entry.txt";

// Friday, 4:58 PM. The database is gone, the backup did its job a little
// too well, and the only honest fix is Monday. The closer is now a status
// line, not a wave goodbye: a machine files a ticket, it does not apologise.
const ENTRY =
  "I deleted the production database at 4:58 PM on a Friday. " +
  "The nightly backup ran on schedule and faithfully backed up the deletion. " +
  "Restore booked for Monday.";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");

console.log(`wrote ${OUT} (${[...ENTRY].length} chars)`);
console.log(ENTRY);

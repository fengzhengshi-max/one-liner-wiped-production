// The Excuse You Blurt Out After Wiping Production — make.fun entry.
//
// The program writes one line (140 characters or fewer): the excuse a
// developer blurts out in the first second after deleting the production
// database, to /output/entry.txt. The excuse is a fixed string: the same
// input always produces the same file, so the two grading runs are
// byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "That DROP TABLE just ran on prod — but in my defense, staging and prod had the same password.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE, "utf8");

console.log(`Wrote ${EXCUSE.length} characters to ${outPath}:`);
console.log(EXCUSE);

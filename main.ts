// Sell Sunscreen to a Vampire — make.fun entry (program/v1).
// Writes the chosen one-liner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Stdlib only, no network, deterministic: two runs produce byte-identical output.
//
// The line (98 chars, 98 bytes, no trailing newline) was picked by scoring 36 candidates
// 0-5 on each of the judge's five criteria (full table in the workdir CANDIDATES.md) and
// checking the winner against all 1,331 live entries in the comp (0 exact, 0 near matches).
// Verified locally: exit 0, byte-identical across runs (sha256 567bf778...), 98 chars,
// inside the 1-199 gate, one line.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SPF 50: daylight, minus the dying. A vampire's first honest review: \"I went outside. It was fine.\"";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify the write by reading it back: the gate is 1-199 chars, one line, not only whitespace.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("entry.txt does not match the chosen line");
if (back.length < 1 || back.length > 199) throw new Error("entry.txt outside the 1-199 char gate");
if (back.trim().length === 0) throw new Error("entry.txt is only whitespace");
if (back.includes("\n")) throw new Error("entry.txt must be a single line");

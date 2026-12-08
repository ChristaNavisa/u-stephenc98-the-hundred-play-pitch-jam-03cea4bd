// The Hundred-Play Pitch Jam — entry program (r6, final round).
// Writes one four-line game pitch to /output/entry.txt:
// Name, Hook, Core loop (first 30 seconds), Why replay.
// Exactly four lines, within 120 words / 800 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "No Rehearsal",
  "Opening night, no rehearsal, and the lead actor has just walked out during the first scene.",
  "In the first thirty seconds you grab the prop the audience throws, read the cue card taped to it, and deliver the next line before the orchestra reaches the next bar.",
  "Every run deals three of fourteen audience props and one of six walkouts, so the same play opens eighty-four different ways, and every line you flub gets written into tomorrow's script — your mistakes become the play.",
];

const words = lines.join(" ").split(/\s+/).filter(Boolean).length;
const chars = lines.join("\n").length;
if (lines.length !== 4 || words > 120 || chars > 800) {
  throw new Error(`pitch must be exactly 4 lines, <=120 words, <=800 chars (got ${lines.length} lines, ${words} words, ${chars} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n") + "\n", "utf8");

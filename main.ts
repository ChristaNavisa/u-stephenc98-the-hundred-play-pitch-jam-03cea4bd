// The Hundred-Play Pitch Jam — entry program.
// Writes one four-line game pitch to /output/entry.txt.
// Plain text, exactly four lines, within 120 words / 800 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "The Substitute",
  "You are the understudy who never rehearsed, and tonight the lead actor has vanished mid-scene.",
  "In the first thirty seconds you catch whatever prop the audience throws on stage, read the cue card taped to it, and improvise the next line while the orchestra refuses to stop.",
  "Every run deals three of fourteen audience props and one of six missing leads, so the same play opens eighty-four different ways, and the crowd heckles you with your own worst line from last time.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

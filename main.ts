import { mkdirSync, writeFileSync } from "node:fs";

// Pitch a Game in One Line — entry text (140 characters or fewer).
// GRANDMA'S BASEMENT flips the haunted-house genre: you don't explore the
// house, you ARE the house, defending it from realtors one squeaky
// floorboard at a time. Original hook, clear premise, instant want-to-play.
// "Cozy horror" is the genre twist that makes the pitch stick in one read.
const ENTRY =
  "GRANDMA'S BASEMENT: a cozy horror game where you play the haunted house, scaring off realtors one squeaky floorboard at a time.";

const MAX_CHARS = 140;

// Self-check: the sealed gate requires 1-140 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(
    `entry is ${ENTRY.length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);

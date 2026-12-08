import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One sentence meant to make a complete stranger smile: warmth first,
// with a small witty surprise (finding money in a forgotten coat).
const LINE =
  "I hope the rest of your day feels like finding money in a coat you forgot you owned — small, unexpected, and entirely yours.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

if (!LINE.trim()) {
  console.error("error: line must not be blank");
  process.exit(1);
}

if (LINE.length < MIN_LENGTH || LINE.length > MAX_LENGTH) {
  console.error(
    `error: line must be ${MIN_LENGTH} to ${MAX_LENGTH} characters, got ${LINE.length}`,
  );
  process.exit(1);
}

if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("error: line must be exactly one line");
  process.exit(1);
}

mkdirSync(dirname("/output/entry.txt"), { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);

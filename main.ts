// The Most Honest Warning Label for Humans
// Writes one warning label for the box of a human being to /output/entry.txt.
// Deterministic: the same single line, byte for byte, on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: This human will insist it is fine while actively falling apart.";

// No trailing newline: the gate counts every byte, and an exact tie on
// judge win rate goes to the smaller text, so the file holds exactly the
// label and nothing else.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");

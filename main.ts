import { mkdirSync, writeFileSync } from "node:fs";

// Your Fridge's Worst Advice — one line of terrible advice from a smart
// fridge to its owner, a single sentence, at most 280 chars.
// Draft 2 (revision): sharper turn — drops the setup, opens on the command
// "Just eat the yogurt", and "the bacteria pay rent now" is a fresher,
// more economical punchline than draft 1's seniority/respect-your-elders.
// Draft 3 (polish): kept the v2 line verbatim after a re-read — the turn
// lands in one breath and the fridge's voice stays helpful, not snarky.
const LINE =
  "Just eat the yogurt — the expiry date is only a suggestion, and the bacteria in there pay rent now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);

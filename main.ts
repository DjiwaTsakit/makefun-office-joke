// The One-Sentence Office Joke-Off.
// Deterministic: no network, no clock, no randomness.
// Writes one sentence (<200 chars) to /output/entry.txt.
//
// Why this line: it is one sentence about office life that anyone who has
// sat through a standup recognises instantly — the joke is the ritual
// itself, six people taking fifteen minutes to say nothing moved. The
// yesterday/tomorrow mirror does the work: the thing they said they'd do
// yesterday is still the thing they'll do tomorrow, so the meeting exists
// to certify that nothing happened, on schedule, every morning.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Our standup is fifteen minutes of six people explaining why the thing they said they'd do yesterday is still the thing they'll do tomorrow.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

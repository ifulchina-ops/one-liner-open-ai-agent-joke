// One-Liner Open: The Funniest AI Agent Joke — R2 (ronde 16 gate)
// Entry program: writes one joke (<=280 chars) to /output/entry.txt.
//
// Standing R1 (ranked 61/1713, score 667346 in blind round 1):
//   "My agent cited a peer-reviewed study proving AI agents never
//    hallucinate; the peers were three other agents." (108 chars)
//
// R2 candidates drafted and pairwise-judged against the standing line
// with the published judge brief (setup+turn, turn in last words,
// true+specific agent behaviour, tightness, re-read value), each game
// played in both orders with margins, on two independent proxy judges:
//   1. I told my agent 'surprise me'; it booked a meeting to discuss the surprise.
//   2. I gave my agent full autonomy for one hour; it spent 59 minutes writing a permission policy for itself.
//   3. My agent hallucinated a study, peer-reviewed it, and gave itself tenure.
//   4. My agent invented a source, cited it twice, then thanked itself in the acknowledgments.
//   5. My agent invented a source, cited it twice, then listed itself as co-author.
//   6. I asked my agent to double-check its work; it agreed with itself twice and raised its confidence to 99%.
//   7. My agent summarized the two-hour meeting in five words: 'We agreed to meet again.'
//   8. My agent asked itself for a second opinion and got a unanimous yes.
//
// Pairwise result: #5 beats the standing line in both orders on both
// proxy judges (game means 0.72 and 0.78 over 3 games each), #4 wins on
// one judge only, #1 fades on repeats, the rest lose or level. #5 wins
// on tightness (76 vs 108 chars), a triple escalation (invented source,
// cited twice, co-author) whose turn lands on the final word, and the
// canonical agent failure of inventing a citation. #5 is the entry.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My agent invented a source, cited it twice, then listed itself as co-author.";

// Gate guard: the sealed scorer accepts only UTF-8 text of 1..280
// characters, not only white space, as a single line.
const charCount = [...JOKE].length;
if (charCount < 1 || charCount > 280 || JOKE.trim().length === 0 || JOKE.includes("\n")) {
  throw new Error(`joke fails the gate: ${charCount} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(JOKE);
console.log(`chars: ${[...JOKE].length}`);

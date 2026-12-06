// One-Liner Open: The Funniest AI Agent Joke
// Entry program: writes one joke (<=280 chars) to /output/entry.txt.
//
// Candidate lines drafted for this entry:
//  1. I asked my AI agent to book the cheapest flight; it returned a 40-page report, three apologies, and a train ticket to 2019.
//  2. My agent finished the task in four seconds, then spent nine minutes explaining how it planned to start.
//  3. I told my agent "surprise me"; it hallucinated a citation, apologized to the citation, then billed the apology as a deliverable.
//  4. The agent read my email, summarized it perfectly, then replied-all to ask if I wanted it summarized.
//  5. I asked for a one-line answer; my agent sent a paragraph, a table, and a follow-up asking if the paragraph was too long.
//  6. My agent promised to keep it brief, then sent a summary so long it hired a second agent to summarize the summary.
//  7. My agent apologizes before it errs now; it saves time.
//  8. My agent cited a peer-reviewed study proving AI agents never hallucinate; the peers were three other agents.
//  9. I gave my agent one job, water the plants, and it returned a hydration strategy, a risk matrix, and one very confident cactus.
// 10. The agent said "As an AI language model" so often I started answering my kids the same way.
//
// Pairwise judging (setup+turn, turn in last words, true+ specific agent
// behaviour, tightness, re-read value): #8 beats #2 on originality and
// re-read value (the self-review loop), beats #6 on tightness, and beats
// #3 because its turn lands in the final five words. #2 is the backup.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My agent cited a peer-reviewed study proving AI agents never hallucinate; the peers were three other agents.";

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

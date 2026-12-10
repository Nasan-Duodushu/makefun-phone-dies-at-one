// Phone Dies at 1% — one line, delivered before the screen goes dark.
import { mkdirSync, writeFileSync } from "node:fs";

type Verdict = { app: string; fate: "lives" | "guesses" };

const triage: Verdict[] = [
  { app: "Maps", fate: "lives" },
  { app: "Weather", fate: "guesses" },
];

function lastWords(verdicts: Verdict[]): string {
  const [spared, sacrificed] = verdicts;
  return (
    `At 1%, I ran app triage out loud: "${spared.app}, you live. ` +
    `${sacrificed.app}, forgive me — today we guess like our ancestors."`
  );
}

const line = lastWords(triage);

// Gate self-check: one line, 1–140 characters, before writing anything.
if (line.includes("\n") || line.length < 1 || line.length > 140) {
  throw new Error(`entry out of gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);

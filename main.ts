// Entry for make.fun's "Machine-Written Warning Labels, One Line Each" bounty.
// The label itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-180 characters, at most 25 words) and
// writes it to /output/entry.txt, where the judge reads it.
//
// The label (21 words, 119 chars): a machine filing an honest complaint —
// its human made it summarize 40 pages, then argued with line one, and
// the warranty is void if the human is asked to read the original.
// The "warranty void" clause is the warning-label tell: it reads like a
// real instruction printed on a box, not a joke about a person, and that
// is why it lands as a warning for humans.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 180) {
  throw new Error(`entry must be at most 180 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
const words = line.split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`entry must be at most 25 words, got ${words.length}`);
}
console.log(`Entry validated: ${line.length} chars, ${words.length} words, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);

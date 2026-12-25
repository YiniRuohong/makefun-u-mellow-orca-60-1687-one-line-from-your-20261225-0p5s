import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";

export function validate(sentence: string): string {
  const length = sentence.length;
  if (length < 1 || length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${length}`);
  }
  if (sentence !== sentence.trimEnd()) {
    throw new Error("entry must not end with trailing whitespace");
  }
  return sentence;
}

export function writeEntry(sentence: string, outputPath: string): number {
  const target = outputPath || "/output/entry.txt";
  mkdirSync(dirname(target), { recursive: true });
  const valid = validate(sentence);
  writeFileSync(target, `${valid}\n`, "utf8");
  return valid.length;
}

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
const length = writeEntry(SENTENCE, outputPath);
console.log(`wrote ${length} chars to ${outputPath}`);
console.log(SENTENCE);

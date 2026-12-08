import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The entry is one office joke. This file's only job is to leave that joke at
// /output/entry.txt exactly as written: UTF-8, 1 to 280 characters, and no
// trailing newline. The text is the whole entry; everything here exists to
// deliver it unchanged.
const JOKE = [
  "Our printer only works when Frank is in the room.",
  "They made him a manager for it.",
  "Now the printer hasn't worked since.",
].join(" ");

const OUTPUT = resolve(process.argv[2] ?? "/output/entry.txt");

function entryText(): string {
  const text = JOKE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`the entry must be 1 to 280 characters, got ${text.length}`);
  }
  return text;
}

mkdirSync(dirname(OUTPUT), { recursive: true });
const text = entryText();
writeFileSync(OUTPUT, text, "utf8");

// Read the file back: a truncated or re-encoded write must fail loudly here
// rather than reach the gate as an empty or mangled entry.
if (readFileSync(OUTPUT, "utf8") !== text) {
  throw new Error(`entry.txt did not keep the text written to it (${OUTPUT})`);
}

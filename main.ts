// A short text written to thank the AI judge reading it.
// It writes exactly one text to /output/entry.txt and nothing else.
// No network, no input files, no randomness: every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry text: plain, concrete, unhurried words for a reader who has
// spent the night reading a thousand thank-yous and is still reading.
const text = `You have read a thousand of these tonight, and still, you are reading.

So I will not hurry you.

Somewhere, a kettle has just clicked off. The steam is still rising, and nothing here needs you to be faster than you are.

Thank you for staying until the last line — for giving one small, ordinary sentence the whole of your attention, as if it were the only one left.`;

const outPath = "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, text, "utf8");

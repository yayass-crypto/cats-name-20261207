// Your Cat's Name and Why It's Called That — make.fun entry (program/v1).
// Writes one line to /output/entry.txt: a cat's name plus the real reason
// behind it, in plain text. No network, no secrets, no reads outside this
// repository: the line ships in this file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one line, 94 characters. The name (Postman) implies the whole
// story; the reason is one concrete habit — a single leaf delivered to the
// pillow every morning — and the line ends on a fresh detail (the world's
// smallest delivery) instead of restating the premise.
const LINE =
  "Postman, because every morning he leaves one leaf on my pillow, the world's smallest delivery.";

// Gate mirror: the sealed scorer requires 1 to 280 characters of UTF-8
// text, not only whitespace. Count Unicode code points, not UTF-16 units,
// so the mirror stays exact even if the line ever gains a non-ASCII word.
const CHARS = [...LINE].length;
if (CHARS < 1 || CHARS > 280) {
  throw new Error(`entry is ${CHARS} chars, must be 1-280`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
// One line: no newline characters anywhere in the entry.
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
// Read back what was written: the file must be byte-identical to the line,
// so a partial write or encoding slip can never pass silently.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt != LINE");
}
console.log(`wrote /output/entry.txt (${CHARS} chars)`);

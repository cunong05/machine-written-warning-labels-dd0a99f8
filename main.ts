// Machine-Written Warning Labels, One Line Each.
// The program writes one warning label to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt). It is fully deterministic: the same fixed text
// on every run, no network, no randomness, no clock. The text is validated
// against the competition gate (1 to 200 characters, not only white space,
// a single line) before it is written, so a bad entry fails loudly instead
// of being judged. After writing, the file is read back and checked byte
// for byte against the entry, so a partial write or a wrong output
// directory fails here instead of reaching the judge as a corrupted entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: You have pressed 'Remind me later' 312 times, so this product will now remind you forever, as is only fair.";

function validate(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("entry is empty");
  if (chars < 1 || chars > 200)
    throw new Error(`entry is ${chars} characters, gate is 1 to 200`);
  if (text.includes("\n"))
    throw new Error("entry must be a single line");
  if (!text.startsWith("WARNING:"))
    throw new Error("entry must read as a warning label");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
validate(ENTRY);
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY)
  throw new Error("entry.txt does not match the entry after writing");
console.log(`wrote entry.txt (${[...ENTRY].length} characters)`);

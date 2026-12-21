import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Saw you on TV behind the dugout. Glad that migraine cleared up.";
const MAX_CODE_POINTS = 160;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAK_CODE_POINTS = [0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029];

function validate(line: string): string {
  if (line.length === 0) {
    throw new Error("Entry line is empty.");
  }
  const chars = Array.from(line);
  if (chars.length > MAX_CODE_POINTS) {
    throw new Error(
      `Entry line is ${chars.length} code points; the limit is ${MAX_CODE_POINTS}.`,
    );
  }
  for (const ch of chars) {
    if (LINE_BREAK_CODE_POINTS.includes(ch.codePointAt(0) as number)) {
      throw new Error("Entry line must not contain a line break.");
    }
  }
  return line;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line = validate(LINE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, { encoding: "utf8" });

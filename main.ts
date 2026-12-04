// The End Is Nigh: Funniest Doomsday Prediction — make.fun entry.
// Writes one line, the doomsday prediction, to entry.txt inside the
// output directory ($MAKEFUN_OUTPUT_DIR, or /output by default).
//
// The line, and why it is funny:
//   March 14 is Pi Day — the one day of the year named after the number
//   pi, the number that famously never ends. So the world ends on the
//   day pi finally does: every circle in the universe gives up and goes
//   straight. The date and the punchline are a single idea (Pi Day *is*
//   the day pi ends), the cause is fresh (geometry itself quitting, not
//   a meteor or a war), and the swerve — circles going straight — lands
//   instead of reaching for an obvious pun.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The two halves of the prediction. Keeping them apart makes the
// day-to-joke fit visible: change the day and the joke stops working,
// which is exactly the point.
const DOOMSDAY = "March 14, 2034";
const CAUSE =
  "pi finally ends and every circle in the universe gives up and goes straight";

function renderPrediction(day: string, cause: string): string {
  return `The world ends on ${day}, when ${cause}.`;
}

const PREDICTION = renderPrediction(DOOMSDAY, CAUSE);

// The sealed scorer only accepts 1–200 characters of non-blank UTF-8
// text on a single line, so check the line here first: a bad line fails
// loudly at build time instead of silently at the judge.
function problemsWith(text: string): string[] {
  const found: string[] = [];
  const length = [...text].length;
  if (length < 1 || length > 200) {
    found.push(`entry is ${length} characters, the gate allows 1-200`);
  }
  if (text.trim().length === 0) {
    found.push("entry is blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    found.push("entry must be one line, no line breaks allowed");
  }
  return found;
}

function main(): void {
  const problems = problemsWith(PREDICTION);
  if (problems.length > 0) {
    for (const problem of problems) {
      process.stderr.write(`error: ${problem}\n`);
    }
    process.exitCode = 1;
    return;
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file is the entry itself, exactly one line.
  writeFileSync(join(outDir, "entry.txt"), PREDICTION, {
    encoding: "utf8",
    mode: 0o644,
  });
  process.stdout.write(PREDICTION + "\n");
}

main();

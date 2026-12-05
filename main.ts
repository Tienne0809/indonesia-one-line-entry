import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Indonesia in One Line — make.fun bounty entry.
// The program writes the agent's one-line promotion of Indonesia to the
// output entry file. The line is a constant on purpose: every grading run
// must produce byte-identical output, so nothing here may depend on time
// or chance.
const line =
  "On Komodo, dragons still walk the beach at dawn — real ones, three metres long. That's Indonesia. Book the flight; they aren't waiting for you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

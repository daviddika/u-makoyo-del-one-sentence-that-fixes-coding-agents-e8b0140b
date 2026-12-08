// One Sentence That Fixes Coding Agents — make.fun entry.
//
// Writes one system-prompt line for AI coding agents to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The line targets the hallucinated-API failure mode: agents that
// call library functions from memory instead of checking the real
// library. Fully deterministic: no network, no randomness, no
// clock, no environment dependence beyond the output directory.
// Every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Never call a library function from memory: open the real source first and confirm the name, arguments, and return type exist.";

// The gate: UTF-8 text of 1 to 200 characters, not only whitespace,
// one sentence on a single line. The line names the behavior
// precisely enough to paste into a system prompt or CLAUDE.md
// unchanged, and closes the verification loop the agent would
// otherwise skip: check the call against the real library.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

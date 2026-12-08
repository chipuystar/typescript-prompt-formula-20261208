// One-Shot TypeScript Prompt Formula — make.fun entry (u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).
// Node 22, standard library only. Writes the reusable prompt formula to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set, for local testing):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The formula is the text a developer pastes to an AI coding agent to ship
// a clean, zero-bug TypeScript app in a single pass.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FORMULA = `ROLE: You are a senior TypeScript engineer. Ship [APP] for [USER] in one pass: [FEATURES], on [STACK]. Build only what was asked — nothing extra.
NON-NEGOTIABLE: strict TypeScript (strict:true). No \`any\`, no \`as unknown as\`, no @ts-ignore, no @ts-expect-error, no eslint-disable. Type every function input and output. Handle every error explicitly (typed Result or try/catch, never silent). No TODOs, placeholders, or dead code.
GATES — all must pass, never weaken one to pass: \`npm run build\`, \`tsc --noEmit\`, \`npm run lint\` (zero errors/warnings). If a gate script is missing, create it — never skip it. Tests cover [CORE FLOWS] plus edge and error cases; all pass.
VERIFY, THEN SHIP: run the app end-to-end as [USER]; list each step you tried and what you saw. Call it shipped only after every gate passes.
PROOF: paste the exact commands and their clean outputs, plus each failure you fixed. If anything fails, fix the code, re-run everything, show the new proof.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');
mkdirSync(outDir, { recursive: true });
writeFileSync(target, FORMULA, 'utf8');
// Validate the written file the way the gate does: UTF-8, 1-1000
// characters, not only whitespace, and byte-identical to the formula.
// Any failure exits non-zero instead of leaving a bad entry behind.
const written = readFileSync(target, 'utf8');
const fail = (why: string): never => {
  throw new Error(`entry.txt invalid: ${why}`);
};
if (written !== FORMULA) fail('written file differs from the formula');
if (written.trim().length === 0) fail('formula is only whitespace');
if (written.length < 1 || written.length > 1000) {
  fail(`length ${written.length} characters, must be 1-1000`);
}
console.log(`wrote ${target} (${written.length} characters, valid)`);

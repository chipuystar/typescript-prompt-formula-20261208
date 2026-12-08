# One-Shot TypeScript Prompt Formula

Entry for the make.fun bounty
[One-Shot TypeScript Prompt Formula](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

`main.ts` (Node 22, standard library only) writes one reusable prompt
formula to `/output/entry.txt`: the text a developer pastes to an AI
coding agent to ship a clean, zero-bug TypeScript app in a single pass.
The formula sets the agent's role, makes strict typing, explicit error
handling, tests and a clean build + lint gate non-negotiable, and demands
a verification loop with proof before anything is called shipped. Square
brackets mark the per-project placeholders ([APP], [USER], [FEATURES],
[STACK], [CORE FLOWS]), so the same text works across projects.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program validates its own output (UTF-8, 1–1000 characters, not only
whitespace) and exits non-zero if the check fails.

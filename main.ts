// SOL Tomorrow: The Sharpest Call Wins
// Entry program: writes the one-sentence SOL price call to entry.txt.
//
// ---------------------------------------------------------------------------
// The call, in plain terms
// ---------------------------------------------------------------------------
// SOL is trading near $68.03 (4 Dec 2026). The thesis for tomorrow
// (5 Dec 2026) is a grind higher, not a breakout:
//
//   * Dip buyers have stepped in on every approach toward $66, so that
//     level is acting as short-term support and a higher low is forming.
//   * Funding is flat, so the move is not crowded with leveraged longs
//     that would need to be flushed first.
//   * Majors are rotating higher, giving SOL a tailwind rather than a
//     headwind from the rest of the market.
//
// Target: a close near $70.50. Invalidation: a daily close below $65.50
// breaks the higher-low structure, and the next magnet is $62.
//
// The program below keeps the entry text as a single constant, validates it
// against the bounty gate (UTF-8, 1-300 characters, not only whitespace),
// and writes it byte-identically on every run — no trailing newline, so
// repeated runs produce the same file hash.
// ---------------------------------------------------------------------------

import { writeFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY_TEXT =
  "SOL closes tomorrow near $70.50 as buyers step in on every dip toward $66 while funding stays flat and majors rotate higher. Wrong if SOL loses $65.50 on a daily close — that breaks the higher-low structure and opens $62.";

// Bounty gate: one text, 1-300 characters, not only whitespace.
const MIN_LENGTH = 1;
const MAX_LENGTH = 300;

interface ValidationResult {
  ok: boolean;
  reason?: string;
}

/**
 * Checks the entry text against the bounty gate and reports the first
 * failing rule, so a bad call is caught here instead of on the grader.
 */
function validateEntryText(text: string): ValidationResult {
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    return {
      ok: false,
      reason: `entry text must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${text.length}`,
    };
  }
  if (text.trim().length === 0) {
    return { ok: false, reason: "entry text must not be only whitespace" };
  }
  return { ok: true };
}

/**
 * Where entry.txt goes: the grader's output directory when provided,
 * otherwise a repo-relative output/ directory for local runs. Only the
 * file is written — the directory itself is never chmodded, because the
 * grader mounts /output root-owned.
 */
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  return resolve(process.cwd(), "output");
}

function main(): void {
  const validation = validateEntryText(ENTRY_TEXT);
  if (!validation.ok) {
    console.error(validation.reason);
    process.exit(1);
  }

  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  // No trailing newline: byte-identical output on every run.
  writeFileSync(outPath, ENTRY_TEXT, "utf8");

  console.log(`wrote ${ENTRY_TEXT.length} characters to ${outPath}`);
}

main();

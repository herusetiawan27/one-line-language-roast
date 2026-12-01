// one-line-language-roast: a single-line roast of JavaScript.
//
// The bounty asks for one line, at most 160 characters, roasting a
// programming language of your choice. Mine targets a real, specific
// JavaScript quirk instead of a generic "JavaScript is weird" jab:
// `typeof null` evaluates to `"object"`. That is not a design choice —
// it is a bug from the language's first implementation in 1995, kept
// ever since because fixing it would break the web. Thirty years on,
// the language still introduces nothing as an object with a straight face.
//
// The roast therefore names the language outright, names the exact
// quirk a working JavaScript developer recognises on sight, and packs
// the punch — "pretending that was the plan" — into the last few words.
//
// Before writing anything, the program self-checks the line against
// the bounty's shape rules (one line, within the cap, clean whitespace,
// full-stopped, no stray control characters, and the roasted language
// named), so a malformed entry fails loudly here instead of silently
// at the gate.

import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "JavaScript looked at null, called it an object, and has spent thirty years pretending that was the plan.";

const MAX_CHARS = 160;

function check(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("roast must be exactly one line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`roast is ${line.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (line !== line.trim()) {
    throw new Error("roast has leading or trailing whitespace");
  }
  if (line.length === 0) {
    throw new Error("roast is empty — even JavaScript deserves better than that");
  }
  // A roast should land like a sentence, not trail off mid-thought.
  if (!line.endsWith(".")) {
    throw new Error("roast must end with a full stop");
  }
  if (line.includes("  ")) {
    throw new Error("roast contains a double space");
  }
  if (line.includes("\t")) {
    throw new Error("roast contains a tab character");
  }
  // The judge weighs a roast whose language is clear from the words alone.
  if (!line.includes("JavaScript")) {
    throw new Error("roast must name its language");
  }
}

check(ROAST);

// The bounty reads the entry from /output/entry.txt; print it too so the
// line is visible in any run log that captures stdout instead.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(ROAST);
console.log(`ok: one line, ${ROAST.length}/${MAX_CHARS} characters`);

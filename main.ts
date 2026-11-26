// Texts From Your Future Self — a make.fun Mini entry.
//
// The brief asks for a text from your future self. This program keeps
// the message as a little time capsule: who it is from, which year it
// comes from, the two regrets, and the advice. It checks the message
// against the bounty's gate (one line, 1–200 characters) and writes it
// to entry.txt.
//
// Node 22, standard library only, no network, no dependencies.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The time capsule. The sender is you, ten years out, texting about the
// two small decisions you are making right now: the gym membership was a
// mistake, but throwing away those leftovers was worse. The advice is to
// eat the pizza — exactly what a future self would say — and the sign-off
// is "You're welcome", because of course it is.
const CAPSULE = new Map<string, string>([
  ["greeting", "Hi, it's you from 2036."],
  ["regret-gym", "The gym membership was a mistake,"],
  ["regret-leftovers", "but throwing away those leftovers was worse."],
  ["advice", "Eat the pizza."],
  ["signoff", "You're welcome."],
]);

// Compose the text in the capsule's insertion order, one space between
// the parts. The order is the joke's order: greeting, regrets, advice,
// sign-off.
function composeText(capsule: Map<string, string>): string {
  return [...capsule.values()].join(" ");
}

const LINE = composeText(CAPSULE);

// The capsule must hold all five parts, in order, and the greeting must
// name the year 2036 — ten years out. A missing part would ship a
// message that starts mid-sentence.
const EXPECTED_KEYS = ["greeting", "regret-gym", "regret-leftovers", "advice", "signoff"];
if ([...CAPSULE.keys()].join(",") !== EXPECTED_KEYS.join(",")) {
  throw new Error("time capsule is missing a part or in the wrong order");
}
if (!CAPSULE.get("greeting")?.includes("2036")) {
  throw new Error("greeting must name the year 2036");
}

// Count characters as Unicode code points. A for...of loop walks code
// points, so an apostrophe counts as one.
function countRunes(text: string): number {
  let total = 0;
  for (const _rune of text) {
    total += 1;
  }
  return total;
}

// The bounty's gate: UTF-8 text, exactly one line, 1–200 characters,
// not blank. Returns the character count when the text passes.
function checkCapsule(text: string): number {
  const n = countRunes(text);
  if (text.trim() === "") {
    throw new Error("text from the future must not be blank");
  }
  if (text.indexOf("\n") !== -1 || text.indexOf("\r") !== -1) {
    throw new Error("text from the future must fit on one line");
  }
  if (n < 1 || n > 200) {
    throw new Error(`text from the future must be 1-200 characters, got ${n}`);
  }
  return n;
}

// Where the sealed scorer looks: $MAKEFUN_OUTPUT_DIR when set, /output
// otherwise. The directory is created when it is missing.
function deliver(text: string): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  // Exactly the line and nothing else — no trailing newline — so two
  // runs always produce byte-identical files.
  writeFileSync(target, text, "utf8");
  return target;
}

// A short fingerprint of the line, so the log can prove which exact text
// was written without printing the whole message again.
function fingerprint(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex").slice(0, 12);
}

const chars = checkCapsule(LINE);
const target = deliver(LINE);
// Read the file back: the sealed scorer reads this file, so a mismatch
// must fail loudly instead of passing silently.
if (readFileSync(target, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the checked text");
}
const bytes = Buffer.byteLength(LINE, "utf8");
console.log(
  `text delivered: ${chars} chars, ${bytes} bytes, sha256 ${fingerprint(LINE)} -> ${target}`,
);

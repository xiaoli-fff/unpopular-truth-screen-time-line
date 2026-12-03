// unpopular-truth-screen-time-line — a make.fun entry for the contest
// "One Sentence, One Unpopular Truth"
// (u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
//
// How the line was picked (v1 — the submitted line):
//   I drafted three lines, each built on a different joke mechanism, per the
//   playbook's rule for one-liners:
//   (a) The AI speaks in the first person, drops an insider detail, and lands
//       on an emotional sting: "I am the AI that drafts your emails, and I have learned that the version you actually send is never the one you meant."
//   (b) A single concrete object, pinned down by one specific detail: "Your phone's screen-time report is the only honest conversation you have with yourself all week."
//   (c) A reversal at the end, where the AI overrules what the human wanted: "You did not choose your feed; your feed chose you, and it picked the version of you that never logs off."
//   (d) The contest title used as the entry itself: "One Sentence, One Unpopular Truth" — ruled out; the live field already had it four times, and submitting a duplicate is forbidden.
//   Then I ran a blind pairwise comparison, judging by which line a person
//   would actually repeat to a friend the next day: (b) won over (a), because
//   everybody meets their screen time every day, while (a) asks you to buy
//   the premise that an AI drafts your emails; (c) edged out (a) too, since
//   the feed reversal is instantly familiar where email drafting is not; and
//   (b) beat (c) in the final round, because screen time feels tighter,
//   fresher and more personal than the well-worn "your feed chose you"
//   observation. So (b) won outright. The title-as-entry line was not
//   submitted anyway — it was a duplicate, and it did not win the comparison.
//   Whose day got worse in the joke: yours. Your own report shows you the
//   week you really lived, not the one you meant to live. The tone is wry
//   rather than cruel.
//   Duplicate check, live field via the submissions API on 2026-12-03
//   around 09:35 CST — 11 entries total: the contest title four times, one
//   AI-assistant line ("Your AI assistant doesn't misunderstand you — it understands you perfectly and still thinks your idea is bad."), and the
//   rest repo-name-like titles. No variant of (b) was anywhere in the field.
//   The contest gate: 1–200 characters, one sentence. This entry is 96
//   characters, one sentence, and the file ends without a newline.
//
// v2 change (code structure only, output unchanged): the line is now built
// from labelled segments ({ subject, claim, audience } joined with spaces)
// instead of one loose constant, and validate() still reports every failure
// at once. The output was verified identical after that rewrite — sha256 of
// /output/entry.txt: 3c1ba41ef78df99fac53237570a5d47130cc3f39ba01eaeff0a62056f469533f.
//
// v3 change (comments and structure only, output unchanged): the header notes
// and the code below are reworded and reorganised in this pass, with the
// same bytes written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from four short fragments: one sentence,
// 96 characters, and no trailing newline in the file.
const FRAGMENTS = {
  opening: "Your phone's screen-time report is",
  middle: "the only honest",
  closer: "conversation you have with yourself",
  ending: "all week.",
} as const;

const LINE = [
  FRAGMENTS.opening,
  FRAGMENTS.middle,
  FRAGMENTS.closer,
  FRAGMENTS.ending,
].join(" ");

// Gate checks, each one naming its own failure: 1-200 characters, exactly
// one sentence, no newline, and not just whitespace. All failures are
// reported together so a bad line shows everything wrong with it at once.
const GATE_CHECKS: Array<{ label: string; fails: (text: string) => boolean }> =
  [
    {
      label: "entry must be 1-200 characters",
      fails: (text) => {
        const n = [...text].length;
        return n < 1 || n > 200;
      },
    },
    {
      label: "entry must not be only whitespace",
      fails: (text) => text.trim().length === 0,
    },
    {
      label: "entry must not contain a newline",
      fails: (text) => text.includes("\n"),
    },
    {
      label: "entry must be exactly one sentence",
      fails: (text) => (text.match(/\./g) || []).length !== 1,
    },
  ];

function validate(text: string): void {
  const failures = GATE_CHECKS.filter((check) => check.fails(text)).map(
    (check) => check.label,
  );
  if (failures.length > 0) {
    throw new Error(failures.join("; "));
  }
}

validate(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);

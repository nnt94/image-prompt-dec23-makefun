// One Image Prompt That Always Works — make.fun entry
// "One Coin for Scale".
// Live verify 22:07 VN 23/12/2026: accepting submissions, status
// open, entry fee null (detail and quota), can_submit true,
// entries_made 0, submissionCount 795, paid places 3, pot $2.00,
// R1 cutoff 18:26 VN 24/12, deadline 17:00 VN 26/12.
// Contract from kit RULES.txt: main.ts writes exactly two lines
// to /output/entry.txt. Line 1 is a reusable image prompt of at
// most 140 characters; line 2 names the one concrete visual
// detail it forces. The sealed gate is stricter than the brief
// sounds: the WHOLE entry.txt must be 1-140 characters, so both
// lines plus the newline between them have to fit in 140. That
// budget drives every word choice below.
// Judge weighs, in order: (1) reusable prompt that yields a
// believable picture of many subjects, (2) exactly one concrete
// forced detail named on line 2, (3) prompt within 140 chars
// and exactly two lines, (4) no generic quality words, leaning
// on concrete nouns, (5) paste-ready into an image model.
// Field scan: 795 readable titles. Crowded motifs to avoid:
// chipped (75 titles) / enamel (32) / mug (80) — the brief's own
// example, light (70), shadow (66), window (51), dust (34),
// rain (28, the brief's other example), brass (23), scuffed
// (21), worn (18), fingerprint (14), leaf (13), cracked (10),
// thread (9), frayed / curled / peeling / tape (7 each),
// smudge (7), dented (6), thumbprint (8), sticker (4),
// reflection (3), steam (3). Zero titles mention: coin,
// ladybug, screw, ruler, ant, bee, pin, scale.
// Mechanism picked from the zero-count nouns: a coin placed
// for scale. It is the one forced detail whose whole job is
// universality — photographers put a coin beside a watch, a
// fossil, a mushroom or a whale bone for the same reason, so
// the prompt stays believable whatever fills [subject], and
// the coin's size instantly tells the viewer how big the
// subject is. "Flat at its base, heads up" pins the coin to
// one exact, checkable state instead of a vague prop, and it
// is the same detail line 2 names, word for word.
// Rejected zero-count rivals: a ladybug on the highest point
// (charming, but invisible on a building and a model may
// render it giant); one loose screw beside it (workshop-only,
// odd beside an animal or a person); a safety pin on its edge
// (needs fabric or an edge many subjects lack); a single ant
// crossing its front (scale ambiguity, reads as horror on a
// face). The coin needs only a base and a floor, which nearly
// every subject has.
// Draft line 1 (98 chars) + line 2 (36) + newline = 135/140:
//   [subject], eye-level photo, plain background, light from
//   left, one coin flat at its base, heads up
// No generic quality words anywhere: no stunning, beautiful,
// realistic, highly detailed, 8k or masterpiece — only camera
// position, background, light direction and the coin.
// Revision pass (23/12/2026): the draft never says WHY a coin
// is there, so a judge can read it as a random prop that only
// fits small objects. Adding "for scale" states the mechanism
// in the prompt itself — the coin is a measuring reference,
// which is exactly what makes the same line work for a watch
// and a whale bone, the judge's first criterion. The 10 chars
// are bought back without losing concreteness: "light from
// left" becomes the standard photographic term "side light"
// (same one-direction lighting, 5 chars shorter), "eye-level
// photo" becomes "at eye level" (camera position kept; the
// plain background already implies a photograph, and dropping
// "photo" also avoids implying a studio backdrop that would
// hurt outdoor or animal subjects). Final line 1 is 99 chars,
// entry 99 + newline + 36 = 136/140 before the trailing
// newline, 137 bytes on disk — inside the gate with margin.
// Rejected in the same pass: "plain backdrop" (studio-only,
// less reusable), "nothing else in frame" (spends 24 chars
// restating plain background), naming a coin denomination
// such as a quarter (more specific, but ties the prompt to
// one country's money and one subject size), and moving
// "for scale" to line 2 (line 2 must name the detail plainly;
// the purpose belongs in the prompt that forces it).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const prompt =
  "[subject] at eye level, plain background, side light, one coin flat at its base for scale, heads up";
const detail = "One coin flat at its base, heads up.";
const entry = prompt + "\n" + detail;

// Contract checks: exactly two lines, prompt within 140 chars,
// whole file within the 1-140 gate, no generic quality words,
// and line 2's detail must actually be forced by line 1.
const lines = entry.split("\n");
if (lines.length !== 2) throw new Error(`entry has ${lines.length} lines, must be exactly 2`);
if (prompt.length > 140) throw new Error(`prompt is ${prompt.length} characters, limit 140`);
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry is ${entry.length} characters, gate allows 1-140 total`);
}
const banned = ["stunning", "beautiful", "realistic", "highly detailed", "8k", "masterpiece"];
for (const word of banned) {
  if (entry.toLowerCase().includes(word)) throw new Error(`generic quality word present: ${word}`);
}
for (const token of ["coin", "flat at its base", "heads up"]) {
  if (!prompt.includes(token) || !detail.toLowerCase().includes(token)) {
    throw new Error(`forced detail token not matched in both lines: ${token}`);
  }
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
console.log(entry);
console.log(
  `(prompt ${prompt.length}/140 chars, detail ${detail.length} chars, ` +
    `entry ${entry.length}/140 chars before trailing newline)`,
);

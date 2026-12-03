// Seven-Day Desk-Break Plan — a make.fun entry.
// Writes one short seven-day plan (1-1000 chars) to /output/entry.txt:
// one 5-minute routine a day, no equipment, for office workers.
const fs = require("node:fs");
const path = require("node:path");

const PLAN = [
  "Seven-Day Desk-Break Plan: 5 minutes a day, no equipment. Do each routine once, at the time shown.",
  "",
  "Mon 10:30 - Neck & shoulders: chin tucks x10 (hold 3s), shoulder rolls x10 each way, ear-to-shoulder stretch 20s a side.",
  "Tue 11:00 - Eyes & breath: look 20 feet away 20s x3, slow blinks x10, breathe in 4s, hold 4s, out 6s x4.",
  "Wed 14:00 - Posture: sit tall, squeeze shoulder blades 5s x8, seated spinal twist 20s a side, arms overhead 20s.",
  "Thu 10:30 - Wrists & hands: wrist circles x10 each way, finger spreads x10, prayer stretch 15s x2, shake hands 10s.",
  "Fri 15:00 - Back & hips: seated hamstring stretch 20s a leg, gentle seated forward fold 20s, hip circles x8 each way.",
  "Sat 09:00 - Full reset: slow neck rolls x5 each way, seated cat-cow x8, breathing 4-4-6 x5, eye rest 20s.",
  "Sun 09:00 - Favourites: repeat your two favourite moves, 2 minutes each, then one slow breathing round (4-4-6 x4).",
  "",
  "Stop any move that hurts. Move slowly, sit tall, breathe normally.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });

// Gate: UTF-8 text, 1-1000 characters, not only whitespace.
if (PLAN.length < 1 || PLAN.length > 1000 || !PLAN.trim()) {
  throw new Error(`entry fails the gate (${PLAN.length} chars)`);
}
fs.writeFileSync(path.join(outDir, "entry.txt"), PLAN + "\n", "utf8");
console.log(`wrote entry.txt (${PLAN.length} chars)`);

import assert from "node:assert/strict";
import { test } from "node:test";
import { createMovementSchedules, glyphForCoverage, noise, particlePosition, LOOP_SECONDS } from "../components/ascii.ts";

test("empty mask cells stay empty and visible cells use ASCII", () => {
  assert.equal(glyphForCoverage(0, 1), "");
  for (const coverage of [0.1, 0.3, 0.7, 1]) {
    for (let seed = 0; seed < 100; seed++) {
      assert.match(glyphForCoverage(coverage, seed), /^[\x21-\x7e]$/);
      assert.ok(noise(seed) >= 0 && noise(seed) < 1);
    }
  }
});

test("independent timings never move more than three characters", () => {
  const seeds = Array.from({ length: 11 }, (_, i) => noise(i));
  const schedules = createMovementSchedules(seeds);
  assert.equal(new Set(schedules.map((moves) => moves[0].start)).size, 11);
  assert.equal(new Set(schedules.flat().map((move) => move.duration)).size, 176);
  const events = schedules.flat().flatMap((move) => [
    { time: move.start, change: 1 },
    { time: move.start + move.duration, change: -1 },
  ]).sort((a, b) => a.time - b.time || a.change - b.change);
  let active = 0;
  let peak = 0;
  for (const event of events) {
    active += event.change;
    peak = Math.max(peak, active);
    assert.ok(active >= 0 && active <= 3);
  }
  assert.equal(peak, 3);
  assert.equal(active, 0);

  for (const [i, moves] of schedules.entries()) {
    const glyph = { x: 90, y: 102, character: "M", seed: seeds[i] };
    let previousEnd = 0;
    for (const move of moves) {
      const from = particlePosition(glyph, previousEnd, moves);
      assert.deepEqual(particlePosition(glyph, (previousEnd + move.start) / 2, moves), from);
      assert.ok(Math.abs((from.x - glyph.x) / 9 % 1) < 1e-9);
      assert.ok(Math.abs((from.y - glyph.y) / 18 % 1) < 1e-9);
      const moving = particlePosition(glyph, move.start + move.duration / 2, moves);
      assert.ok((moving.x === from.x) !== (moving.y === from.y));
      previousEnd = move.start + move.duration;
      const beforeEnd = particlePosition(glyph, previousEnd - 1e-7, moves);
      const end = particlePosition(glyph, previousEnd, moves);
      assert.ok(Math.hypot(beforeEnd.x - end.x, beforeEnd.y - end.y) < 1e-6);
    }
    for (const time of [0, 1.4, 8, 95.99]) {
      const a = particlePosition(glyph, time, moves);
      const b = particlePosition(glyph, time + LOOP_SECONDS, moves);
      assert.ok(Math.hypot(a.x - b.x, a.y - b.y) < 1e-9);
    }
    assert.deepEqual(particlePosition(glyph, LOOP_SECONDS - 1e-7, moves), particlePosition(glyph, 0, moves));
  }
});

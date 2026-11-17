export const WIDTH = 920;
export const HEIGHT = 340;
export const LOOP_SECONDS = 96;

export type Glyph = { x: number; y: number; character: string; seed: number };

// Stable noise keeps the wordmark identical across resizes and prop updates.
export function noise(seed: number): number {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

export function glyphForCoverage(coverage: number, seed: number): string {
  if (coverage < 0.08) return "";
  const palette = coverage < 0.25 ? ".,:" : coverage < 0.55 ? ";:clx" : "MMMWNKX0";
  return palette[Math.floor(noise(seed) * palette.length)];
}

export type Move = { start: number; duration: number };

export function createMovementSchedules(seeds: number[]): Move[][] {
  const schedules: Move[][] = seeds.map(() => []);
  // Each of three lanes runs one move at a time, so concurrency cannot exceed three.
  for (let lane = 0; lane < 3; lane++) {
    let cursor = 0;
    for (let step = 0; step < 16; step++) {
      for (let index = lane; index < seeds.length; index += 3) {
        const seed = seeds[index] * 1000 + step * 73;
        cursor += 0.4 + noise(seed) * 1.8;
        const duration = 0.25 + noise(seed + 19) * 0.65;
        schedules[index].push({ start: cursor, duration });
        cursor += duration;
      }
    }
    const scale = LOOP_SECONDS / (cursor + 1);
    for (let index = lane; index < seeds.length; index += 3) {
      for (const move of schedules[index]) {
        move.start *= scale;
        move.duration *= scale;
      }
    }
  }
  return schedules;
}

export function particlePosition(glyph: Glyph, time: number, moves: Move[]) {
  const phase = ((time % LOOP_SECONDS) + LOOP_SECONDS) % LOOP_SECONDS;
  let index = 0;
  while (index < moves.length && phase >= moves[index].start + moves[index].duration) index++;
  const move = moves[index];
  const progress = move ? Math.max(0, Math.min(1, (phase - move.start) / move.duration)) : 0;
  const eased = progress * progress * (3 - 2 * progress);
  const strideX = 9 * (1 + Math.floor(noise(glyph.seed * 31) * 3));
  const strideY = 18;
  const direction = glyph.seed < 0.5 ? -1 : 1;
  function cell(at: number) {
    const leg = Math.floor((at % 16) / 4);
    const offset = at % 4;
    return {
      x: leg === 0 ? offset : leg === 1 ? 4 : leg === 2 ? 4 - offset : 0,
      y: leg === 0 ? 0 : leg === 1 ? offset : leg === 2 ? 4 : 4 - offset,
    };
  }
  const from = cell(index);
  const to = cell(index + 1);
  return {
    x: glyph.x + (from.x + (to.x - from.x) * eased) * strideX * direction,
    y: glyph.y + (from.y + (to.y - from.y) * eased) * strideY * direction,
  };
}

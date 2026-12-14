// The logic of the "Resistenzspiel": a dish with 40 bacteria, one of them resistant from the start, and a treatment of
// 1 to 10 days. Pure functions, whole numbers only. Every day each bacterium divides; under the antibiotic 90 % of the
// sensitive ones die per day, the resistant ones do not; after the last day of taking it everybody divides without loss.
// The seed only decides which place in the dish the resistant bacterium has and where the bacteria sit (a drawing).
// Style of the module after InfektionsKurve.ts of this app (own work); the generator is the well known mulberry32.

export type State = { day: number; sensitive: number; resistant: number };
export type Params = { days: number; kill: number };
export type Run = { seed: number; order: number[]; states: State[] };
export type Slot = "sensitive" | "resistant" | "empty";
export type Spot = { x: number; y: number };

/** The bacteria in the dish at the start, the days that are simulated, the share killed per day. */
export const start = 40;
export const horizon = 14;
export const killShare = 0.9;
/** The most and the fewest days of taking, and the number of circles drawn. */
export const minDays = 1;
export const maxDays = 10;
export const circles = 40;

/** A small, fast random generator: the same seed gives the same numbers. */
export function random(seed: number): () => number {
  let a = Math.trunc(seed) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The numbers of the clamped days of taking. */
export function clampDays(days: number): number {
  return Math.min(maxDays, Math.max(minDays, Math.round(Number.isFinite(days) ? days : minDays)));
}

/** A shuffled list 0..n-1. */
export function shuffle(n: number, rnd: () => number): number[] {
  const list = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [list[i], list[j]] = [list[j] as number, list[i] as number];
  }
  return list;
}

/** The first state: 40 bacteria, one of them resistant. */
export function initial(): State {
  return { day: 0, sensitive: start - 1, resistant: 1 };
}

/** One day: all divide; on a day of taking, 90 % of the sensitive ones die (rounded to whole bacteria). */
export function step(state: State, params: Params): State {
  const day = state.day + 1;
  const sensitive2 = state.sensitive * 2;
  const resistant2 = state.resistant * 2;
  const taking = day <= clampDays(params.days);
  const sensitive = taking ? Math.round(sensitive2 * (1 - params.kill)) : sensitive2;
  return { day, sensitive, resistant: resistant2 };
}

/** The whole run for a seed and the days of taking: the states of day 0 to `horizon`, and the order of the places. */
export function run(seed: number, days: number, horizonDays = horizon): Run {
  const rnd = random(seed);
  const order = shuffle(circles, rnd);
  const params: Params = { days, kill: killShare };
  const states: State[] = [initial()];
  for (let d = 1; d <= horizonDays; d++) states.push(step(states[d - 1] as State, params));
  return { seed, order, states };
}

/** The share of resistant bacteria in per cent, one decimal. */
export function share(state: State): number {
  const total = state.sensitive + state.resistant;
  return total === 0 ? 0 : Math.round((1000 * state.resistant) / total) / 10;
}

/** How many of the 40 circles show sensitive and resistant bacteria (exact up to 40, then in proportion, at least one). */
export function shown(state: State): { sensitive: number; resistant: number } {
  const total = state.sensitive + state.resistant;
  if (total <= circles) return { sensitive: state.sensitive, resistant: state.resistant };
  let resistant = state.resistant > 0 ? Math.max(1, Math.round((circles * state.resistant) / total)) : 0;
  let sensitive = state.sensitive > 0 ? Math.max(1, Math.round((circles * state.sensitive) / total)) : 0;
  while (resistant + sensitive > circles) {
    if (sensitive > resistant) sensitive--;
    else resistant--;
  }
  return { sensitive, resistant };
}

/** One bacterium of a circle stands for this many; 1 up to 40 bacteria. */
export function perCircle(state: State): number {
  return Math.max(1, Math.round((state.sensitive + state.resistant) / circles));
}

/** What each of the 40 places shows: resistant ones from the front of the order, sensitive ones from its back. */
export function slots(state: State, order: number[]): Slot[] {
  const n = shown(state);
  const out: Slot[] = Array.from({ length: circles }, () => "empty");
  for (let i = 0; i < n.resistant; i++) out[order[i] as number] = "resistant";
  for (let i = 0; i < n.sensitive; i++) out[order[circles - 1 - i] as number] = "sensitive";
  return out;
}

/** The 40 places in a dish of the size 300 x 300: a hex grid around the middle, shifted a little by the seed. */
export function layout(seed: number): Spot[] {
  const rnd = random(seed + 7919);
  const gap = 34;
  const grid: Spot[] = [];
  for (let row = -5; row <= 5; row++)
    for (let col = -5; col <= 5; col++)
      grid.push({ x: 150 + (col + (row % 2 === 0 ? 0 : 0.5)) * gap, y: 150 + row * gap * 0.866 });
  grid.sort((a, b) => Math.hypot(a.x - 150, a.y - 150) - Math.hypot(b.x - 150, b.y - 150));
  return grid.slice(0, circles).map((p) => ({
    x: Math.round((p.x + (rnd() - 0.5) * 5) * 10) / 10,
    y: Math.round((p.y + (rnd() - 0.5) * 5) * 10) / 10,
  }));
}

/** A whole number with a narrow space between the thousands: 1 234 567. */
export function formatNumber(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/** A percentage with a decimal comma: 2,5. */
export function formatPercent(p: number): string {
  return String(p).replace(".", ",");
}

/** A text with {name} replaced by the values. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (all, key: string) => (key in values ? String(values[key]) : all));
}

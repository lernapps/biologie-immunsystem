import { expect, test } from "vite-plus/test";
import {
  circles,
  clampDays,
  fill,
  formatNumber,
  formatPercent,
  horizon,
  initial,
  layout,
  perCircle,
  random,
  run,
  share,
  shown,
  slots,
  start,
  step,
} from "./Resistenzspiel.ts";

const params = (days: number) => ({ days, kill: 0.9 });

test("the dish starts with 40 bacteria, one of them resistant", () => {
  const s = initial();
  expect(s.sensitive + s.resistant).toBe(start);
  expect(s.resistant).toBe(1);
});

test("the numbers are whole and never negative, for every seed and every length of taking", () => {
  for (const seed of [1, 2, 3, 99])
    for (let days = 1; days <= 10; days++)
      for (const s of run(seed, days).states) {
        expect(Number.isInteger(s.sensitive)).toBe(true);
        expect(Number.isInteger(s.resistant)).toBe(true);
        expect(s.sensitive).toBeGreaterThanOrEqual(0);
        expect(s.resistant).toBeGreaterThanOrEqual(0);
      }
});

test("with one day of taking more sensitive bacteria are left at the end than with seven days", () => {
  const short = run(1, 1).states[horizon] as { sensitive: number };
  const long = run(1, 7).states[horizon] as { sensitive: number };
  expect(short.sensitive).toBeGreaterThan(long.sensitive);
});

test("the resistant number never falls", () => {
  for (let days = 1; days <= 10; days++) {
    const states = run(5, days).states;
    states.forEach(
      (s, i) => i > 0 && expect(s.resistant).toBeGreaterThanOrEqual((states[i - 1] as typeof s).resistant),
    );
  }
});

test("the same seed gives the same run, another seed another order of the places", () => {
  expect(run(7, 5)).toEqual(run(7, 5));
  expect(run(7, 5).order).not.toEqual(run(8, 5).order);
  expect(layout(7)).toEqual(layout(7));
  const a = random(3);
  const b = random(3);
  expect([a(), a(), a()]).toEqual([b(), b(), b()]);
});

test("one step: doubling, then 90 % of the sensitive ones die only on a day of taking", () => {
  expect(step(initial(), params(3))).toEqual({ day: 1, sensitive: 8, resistant: 2 });
  const after = step({ day: 3, sensitive: 10, resistant: 4 }, params(3));
  expect(after).toEqual({ day: 4, sensitive: 20, resistant: 8 });
});

test("after a long taking hardly any sensitive bacteria are left, the resistant ones multiply", () => {
  const s = run(1, 10).states;
  expect((s[10] as { sensitive: number }).sensitive).toBeLessThan(30);
  expect((s[horizon] as { resistant: number }).resistant).toBeGreaterThan((s[10] as { resistant: number }).resistant);
  expect(share(s[horizon] as (typeof s)[0])).toBeGreaterThan(share(s[0] as (typeof s)[0]));
});

test("the share of resistant bacteria is in per cent", () => {
  expect(share({ day: 0, sensitive: 39, resistant: 1 })).toBe(2.5);
  expect(share({ day: 5, sensitive: 0, resistant: 8 })).toBe(100);
});

test("the dish always shows 40 or fewer circles, at least one of each kind that is there", () => {
  for (const s of run(2, 4).states) {
    const n = shown(s);
    expect(n.sensitive + n.resistant).toBeLessThanOrEqual(circles);
    if (s.resistant > 0) expect(n.resistant).toBeGreaterThanOrEqual(1);
    if (s.sensitive > 0) expect(n.sensitive).toBeGreaterThanOrEqual(1);
    expect(perCircle(s)).toBeGreaterThanOrEqual(1);
  }
  expect(shown({ day: 0, sensitive: 39, resistant: 1 })).toEqual({ sensitive: 39, resistant: 1 });
});

test("the places keep their kind and the resistant one starts at the place of the seed", () => {
  const r = run(4, 3);
  const first = slots(r.states[0] as ReturnType<typeof initial>, r.order);
  expect(first.filter((x) => x === "resistant")).toHaveLength(1);
  expect(first[r.order[0] as number]).toBe("resistant");
  expect(first.filter((x) => x === "sensitive")).toHaveLength(39);
  const later = slots(r.states[horizon] as ReturnType<typeof initial>, r.order);
  expect(later[r.order[0] as number]).toBe("resistant");
});

test("the 40 places do not touch", () => {
  const spots = layout(11);
  expect(spots).toHaveLength(circles);
  for (let i = 0; i < spots.length; i++) {
    const p = spots[i] as { x: number; y: number };
    expect(Math.hypot(p.x - 150, p.y - 150)).toBeLessThan(125);
    for (let j = i + 1; j < spots.length; j++) {
      const q = spots[j] as { x: number; y: number };
      expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeGreaterThan(26);
    }
  }
});

test("days of taking stay between 1 and 10; numbers and texts are formatted", () => {
  expect(clampDays(0)).toBe(1);
  expect(clampDays(99)).toBe(10);
  expect(clampDays(Number.NaN)).toBe(1);
  expect(formatNumber(1234567)).toBe("1 234 567");
  expect(formatNumber(40)).toBe("40");
  expect(formatPercent(2.5)).toBe("2,5");
  expect(fill("{a} und {b} {c}", { a: 1, b: "x" })).toBe("1 und x {c}");
});

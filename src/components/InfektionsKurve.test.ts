import { expect, test } from "vite-plus/test";
import {
  antibodies,
  antibodies2,
  curve,
  fever,
  firstAbove,
  frame,
  infection1,
  infection2,
  isWide,
  labelRows,
  marker,
  memory,
  order,
  pathogens,
  pathogens2,
  peakTime,
  sample,
  vaccineAntibodies,
  vaccineMemory,
  view,
} from "./InfektionsKurve.ts";

const max = (f: (t: number) => number, a: number, b: number): number => Math.max(...sample(f, a, b).map((p) => p.v));

test("fever peaks after the pathogens", () => {
  expect(peakTime(fever, 0, 1)).toBeGreaterThan(peakTime(pathogens, 0, 1));
});

test("antibodies start after the pathogens, then stay raised and fall slowly", () => {
  const start = (f: (t: number) => number): number => firstAbove(f, 0.02, 0, 1);
  expect(start(antibodies)).toBeGreaterThan(start(pathogens));
  expect(antibodies(1)).toBeGreaterThan(0.3);
  expect(antibodies(2)).toBeLessThan(max(antibodies, 0, 1));
  expect(antibodies(2)).toBeGreaterThan(0.3);
});

test("memory cells rise in steps and never fall", () => {
  const values = sample((t) => memory(t, true), 0, 2).map((p) => p.v);
  values.forEach((v, i) => i > 0 && expect(v).toBeGreaterThanOrEqual(values[i - 1] as number));
  expect(memory(1)).toBeGreaterThan(0.25);
  expect(memory(2, true)).toBeGreaterThan(memory(2));
});

test("the second answer is higher and earlier after the infection than the first", () => {
  const first = peakTime(antibodies, 0, 1) - infection1;
  const second = peakTime(antibodies2, 1, 2) - infection2;
  expect(second).toBeLessThan(first);
  expect(max(antibodies2, 1, 2)).toBeGreaterThan(max(antibodies, 0, 1));
  expect(max(pathogens2, 1, 2)).toBeLessThan(max(pathogens, 0, 1) / 2);
  expect(pathogens2(2)).toBe(0);
});

test("the vaccination raises antibodies and memory without pathogens", () => {
  expect(max(vaccineAntibodies, 1.1, 2)).toBeGreaterThan(0.4);
  expect(vaccineMemory(2)).toBeGreaterThan(0.2);
});

test("every layer, with and without a second span, has finite points inside the viewBox", () => {
  for (const wide of [false, true])
    for (const boosted of [false, true])
      for (const id of order) {
        if (!wide && (id === "zweit" || id === "impfung")) continue;
        const c = curve(id, wide, boosted);
        const numbers = [...c.paths.join(" ").matchAll(/-?\d+(\.\d+)?/g)].map((m) => Number(m[0]));
        expect(numbers.length).toBeGreaterThan(20);
        for (const n of [...numbers, c.end.x, c.end.y]) expect(Number.isFinite(n)).toBe(true);
        for (let i = 0; i < numbers.length; i += 2) {
          expect(numbers[i]).toBeGreaterThanOrEqual(frame.left);
          expect(numbers[i]).toBeLessThanOrEqual(frame.right);
          expect(numbers[i + 1]).toBeGreaterThan(0);
          expect(numbers[i + 1]).toBeLessThanOrEqual(frame.bottom);
        }
        expect(c.end.x).toBeLessThanOrEqual(view.width);
        expect(marker(id, c.end.x, c.end.y)).not.toContain("NaN");
      }
});

test("a second span is drawn only for the second infection or the vaccination", () => {
  expect(isWide(["erreger", "fieber"])).toBe(false);
  expect(isWide(["erreger", "zweit"])).toBe(true);
  expect(isWide(["impfung"])).toBe(true);
});

test("the names at the line ends keep their distance and stay in the frame", () => {
  const rows = labelRows([100, 102, 104, 190, 195]);
  const sorted = [...rows].sort((a, b) => a - b);
  sorted.forEach((r, i) => i > 0 && expect(r - (sorted[i - 1] as number)).toBeGreaterThanOrEqual(16.9));
  for (const r of rows) {
    expect(r).toBeGreaterThanOrEqual(frame.top - 8);
    expect(r).toBeLessThanOrEqual(frame.bottom);
  }
});

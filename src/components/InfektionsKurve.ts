// The shapes of the "Infektionskurve": a schema over time (no numbers, no days) from which the learner switches layers
// on and off. Pure functions: a value is 0..1 (relative level), the time t is 0..1 for the first span and 1..2 for the
// second span (second infection or vaccination). All values are invented, the curves are a drawing, no measurement.
// Style of the module after the PulsDiagramm of biologie-kreislauf (own work, CC BY-SA 4.0, Oliver Jägle).

export type LayerId = "erreger" | "fieber" | "antikoerper" | "gedaechtnis" | "zweit" | "impfung";
export type Point = { t: number; v: number };

/** The size of the drawing (viewBox 0 0 400 240) and the frame of the plot. */
export const view = { width: 400, height: 240 };
export const frame = { left: 34, right: 386, top: 60, bottom: 196 };

/** Time of the first infection, of the first symptoms, of the second infection and of the vaccination. */
export const infection1 = 0.04;
export const symptoms = 0.24;
export const infection2 = 1.15;
export const vaccination = 1.15;

/** The drawing order from below to above. */
export const order: LayerId[] = ["gedaechtnis", "antikoerper", "fieber", "erreger", "zweit", "impfung"];

function smooth(a: number, b: number, t: number): number {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
}

/** A smooth hill from `a` over the top `p` (value 1) to `b`. */
function bump(t: number, a: number, p: number, b: number): number {
  if (t <= a || t >= b) return 0;
  return t < p ? smooth(a, p, t) : 1 - smooth(p, b, t);
}

/** Pathogens in the body: rise after the infection, top, fall. */
export const pathogens = (t: number): number => 0.85 * bump(t, infection1, 0.3, 0.62);

/** Body temperature: a normal level, the fever follows the pathogens a little later. */
export const fever = (t: number): number => 0.18 + 0.5 * bump(t, 0.2, 0.4, 0.7);

/** Antibodies of the first answer: start late, rise, stay raised, fall slowly. */
export const antibodies = (t: number): number => 0.65 * smooth(0.22, 0.58, t) - 0.23 * smooth(0.6, 2, t);

/** Memory cells: stay for good after the first infection, in steps; a second infection adds one more step. */
export const memory = (t: number, boosted = false): number =>
  0.17 * smooth(0.4, 0.46, t) + 0.13 * smooth(0.55, 0.61, t) + (boosted ? 0.12 * smooth(1.2, 1.26, t) : 0);

/** The same pathogens a second time: few and short. */
export const pathogens2 = (t: number): number => 0.2 * bump(t, infection2, 1.22, 1.4);

/** Antibodies at the second infection: faster and higher than the first answer, on top of the level that stayed. */
export const antibodies2 = (t: number): number =>
  antibodies(t) + 0.45 * smooth(1.17, 1.33, t) * (1 - 0.5 * smooth(1.35, 2, t));

/** Antibodies after a vaccination without disease, and the memory cells after it. */
export const vaccineAntibodies = (t: number): number => 0.58 * smooth(1.2, 1.5, t) - 0.16 * smooth(1.6, 2, t);
export const vaccineMemory = (t: number): number => 0.2 * smooth(1.3, 1.36, t) + 0.12 * smooth(1.45, 1.51, t);

/** The values of `f` from `t0` to `t1`, dense enough for a smooth line. */
export function sample(f: (t: number) => number, t0: number, t1: number, n = 72): Point[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = t0 + ((t1 - t0) * i) / n;
    return { t, v: f(t) };
  });
}

/** The time at which `f` is highest between `t0` and `t1`. */
export function peakTime(f: (t: number) => number, t0: number, t1: number): number {
  let best = t0;
  for (const p of sample(f, t0, t1, 400)) if (f(p.t) > f(best) + 1e-12) best = p.t;
  return best;
}

/** The first time at which `f` is above `level` between `t0` and `t1`. */
export function firstAbove(f: (t: number) => number, level: number, t0: number, t1: number): number {
  for (const p of sample(f, t0, t1, 400)) if (p.v > level) return p.t;
  return t1;
}

/** Whether a drawing has a second span: only when a layer needs it. */
export function isWide(ids: string[]): boolean {
  return ids.includes("zweit") || ids.includes("impfung");
}

/** The pixel position of a time and of a level. */
export function x(t: number, wide: boolean): number {
  return frame.left + (t / (wide ? 2 : 1)) * (frame.right - frame.left);
}
export function y(v: number): number {
  return frame.bottom - v * (frame.bottom - frame.top - 6);
}

const round = (n: number): number => Math.round(n * 10) / 10;

/** The path of a line through the points. */
export function path(points: Point[], wide: boolean): string {
  return points.map((p, i) => `${i === 0 ? "M" : "L"}${round(x(p.t, wide))} ${round(y(p.v))}`).join(" ");
}

export type Curve = { id: LayerId; paths: string[]; end: { x: number; y: number } };

/** The lines of a layer: one or two paths and the end of the main line (where its name is written). */
export function curve(id: LayerId, wide: boolean, boosted: boolean): Curve {
  const tEnd = wide ? 2 : 1;
  const line = (f: (t: number) => number, t0: number, t1: number): Point[] => sample(f, t0, t1);
  let main: Point[];
  let extra: Point[] | undefined;
  if (id === "erreger") main = line(pathogens, 0, 1);
  else if (id === "fieber") main = line(fever, 0, 1);
  else if (id === "antikoerper") main = line(antibodies, 0, tEnd);
  else if (id === "gedaechtnis") main = line((t) => memory(t, boosted), 0, tEnd);
  else if (id === "zweit") {
    main = line(antibodies2, 1, 2);
    extra = line(pathogens2, 1, 2);
  } else {
    main = line(vaccineAntibodies, 1.1, 2);
    extra = line(vaccineMemory, 1.1, 2);
  }
  const last = main[main.length - 1] as Point;
  return {
    id,
    paths: [path(main, wide), ...(extra ? [path(extra, wide)] : [])],
    end: { x: round(x(last.t, wide)), y: round(y(last.v)) },
  };
}

/** The y of the names at the line ends: above the end, pushed apart so that no two overlap. */
export function labelRows(ends: number[], gap = 22): number[] {
  const low = frame.top - 8;
  const high = frame.bottom - 6;
  const idx = ends.map((_, i) => i).sort((a, b) => (ends[a] as number) - (ends[b] as number));
  const out = ends.map((e) => Math.min(high, Math.max(low, e - 9)));
  let prev = -Infinity;
  for (const i of idx) {
    out[i] = Math.max(out[i] as number, prev + gap);
    prev = out[i] as number;
  }
  // push back up if the lowest ones left the frame
  let next = Infinity;
  for (const i of [...idx].reverse()) {
    out[i] = Math.min(out[i] as number, next - gap, high);
    next = out[i] as number;
  }
  return out;
}

/** A small mark at the end of a line (the second mark besides colour and dash): circle, square, triangle, diamond. */
export function marker(id: LayerId, cx: number, cy: number): string {
  const r = 5;
  const shape = {
    erreger: `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0Z`,
    fieber: `M${cx - r} ${cy - r}h${2 * r}v${2 * r}h${-2 * r}Z`,
    antikoerper: `M${cx} ${cy - r - 1}L${cx + r + 1} ${cy + r}H${cx - r - 1}Z`,
    gedaechtnis: `M${cx} ${cy - r - 1}L${cx + r + 1} ${cy}L${cx} ${cy + r + 1}L${cx - r - 1} ${cy}Z`,
    zweit: `M${cx - r} ${cy - r}L${cx + r} ${cy + r}M${cx + r} ${cy - r}L${cx - r} ${cy + r}`,
    impfung: `M${cx} ${cy - r - 1}L${cx + r + 1} ${cy + r}H${cx - r - 1}ZM${cx - 2} ${cy + 1}h4`,
  };
  return shape[id];
}

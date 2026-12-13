// Körperumriss aus lernapps/biologie-kreislauf (#411, #410), erweitert um die Ebene Abwehr; eigene Zeichnung
// CC BY-SA 4.0, Oliver Jägle.
import { expect, test } from "vite-plus/test";
import { attrsOf, known, statusSentence, toggled, type Layer } from "./KoerperumrissAbwehr.ts";
import { parts, type Part } from "./KoerperumrissAbwehrZeichnung.ts";

const ids = (list: Part[]): string[] =>
  list.flatMap((part) => [...(part.a["id"] ? [part.a["id"]] : []), ...ids(part.c ?? [])]);

/** The group of a layer. */
const group = (layer: string): Part | undefined => parts.find((part) => part.a["id"] === `ebene-${layer}`);

test("the drawing has the outline and each layer as a group with content, in the order from below", () => {
  const layers = ["umriss", "skelett", "muskeln", "verdauung", "atmung", "kreislauf", "abwehr"];
  for (const layer of layers) expect(group(layer)?.c?.length ?? 0).toBeGreaterThan(0);
  const order = parts.flatMap((part) => (part.a["id"]?.startsWith("ebene-") ? [part.a["id"].slice(6)] : []));
  expect(order).toEqual([...layers, "nerven"]);
});

test("the layer of the nerves is still an empty placeholder", () => {
  expect(group("nerven")).toBeDefined();
  expect(group("nerven")?.c).toBeUndefined();
});

test("the lungs and the heart have their own pattern, not only their own colour", () => {
  expect(JSON.stringify(group("atmung"))).toContain("url(#ge-at-blaeschen)");
  expect(JSON.stringify(group("kreislauf"))).toContain("url(#ge-kr-gitter)");
});

test("the drawing has no text, script or link to the outside", () => {
  const json = JSON.stringify(parts);
  expect(json).not.toMatch(/"t":"(text|script|image|use|a)"/);
  expect(json).not.toMatch(/https?:/);
});

test("every pattern a layer uses is defined", () => {
  const all = ids(parts);
  const used = [...JSON.stringify(parts).matchAll(/url\(#([a-z0-9-]+)\)/g)].map((m) => m[1]);
  for (const id of used) expect(all).toContain(id);
});

test("the layer of the immune system has its own pattern and its own kind of line", () => {
  const json = JSON.stringify(group("abwehr"));
  expect(json).toContain("url(#ge-ab-rauten)");
  expect(json).toContain('"stroke":"#2e6b2e"');
  expect(json).toContain("#cfe8c8");
  expect(json).toContain('"stroke-dasharray":"0.1 3.8"');
});

test("each part of the layer of the immune system is a group with an id and content", () => {
  const partIds = ["knochenmark", "lymphbahnen", "thymus", "milz", "lymphknoten"].map((name) => `abwehr-${name}`);
  expect(group("abwehr")?.c?.map((part) => part.a["id"])).toEqual(partIds);
  for (const part of group("abwehr")?.c ?? []) {
    expect(part.t).toBe("g");
    expect(part.c?.length ?? 0).toBeGreaterThan(0);
  }
});

test("the lymph nodes lie on both sides: neck, armpits and groins", () => {
  const nodes = group("abwehr")?.c?.find((part) => part.a["id"] === "abwehr-lymphknoten")?.c ?? [];
  expect(nodes).toHaveLength(16);
  const xs = nodes.map((node) => Number(/translate\(([\d.]+) /.exec(node.a["transform"] ?? "")?.[1]));
  expect(xs.filter((x) => x < 200)).toHaveLength(8);
  expect(xs.filter((x) => x > 200)).toHaveLength(8);
});

const layers: Layer[] = [
  { id: "skelett", label: "Skelett" },
  { id: "abwehr", label: "Abwehr" },
];

/** The value of display of the group of a layer while the layers in `on` are on. */
const display = (layer: string, on: string[]): string | undefined => {
  const part = group(layer);
  return part ? attrsOf(part, on)["display"] : "missing";
};

test("the learner can switch the layer of the immune system, like the five layers before it", () => {
  expect(known).toEqual(["skelett", "muskeln", "verdauung", "atmung", "kreislauf", "abwehr"]);
});

test("the layer of the immune system is off until its switch is used; the outline is always on", () => {
  let on: string[] = [];
  expect(display("abwehr", on)).toBe("none");
  expect(display("umriss", on)).toBeUndefined();
  on = toggled(on, "abwehr");
  expect(on).toEqual(["abwehr"]);
  expect(display("abwehr", on)).toBeUndefined();
  expect(display("skelett", on)).toBe("none");
  expect(display("nerven", ["nerven"])).toBe("none");
  on = toggled(on, "abwehr");
  expect(display("abwehr", on)).toBe("none");
});

test("only the group of a layer is switched, not the parts in it", () => {
  const milz = group("abwehr")?.c?.find((part) => part.a["id"] === "abwehr-milz");
  expect(milz).toBeDefined();
  if (milz) expect(attrsOf(milz, [])).toEqual({ id: "abwehr-milz" });
});

test("the status names the layers on with the labels of the props, in the order of the switches", () => {
  const status = "Zu sehen: {layers}.";
  expect(statusSentence(status, "nur der Umriss", layers, [])).toBe("Zu sehen: nur der Umriss.");
  expect(statusSentence(status, "nur der Umriss", layers, ["abwehr"])).toBe("Zu sehen: Abwehr.");
  expect(statusSentence(status, "nur der Umriss", layers, ["abwehr", "skelett"])).toBe("Zu sehen: Skelett, Abwehr.");
});

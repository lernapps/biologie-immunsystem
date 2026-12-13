// What KoerperumrissAbwehr.vue decides without the DOM: which layers the learner can switch, which attributes a part
// of the drawing gets while some layers are on, and the sentence that names the layers on.
// Körperumriss aus lernapps/biologie-nerven (work), das auf biologie-kreislauf (#411) und biologie-koerper (#410)
// beruht; Ebene Abwehr ergänzt; eigene Zeichnung CC BY-SA 4.0, Oliver Jägle.
import type { Part } from "./KoerperumrissAbwehrZeichnung.ts";

/** The layers the learner can switch, in the order from below; the outline is always on. */
export const known = ["skelett", "muskeln", "verdauung", "atmung", "kreislauf", "nerven", "hormone", "abwehr"] as const;

/** The id of a layer the learner can switch. */
export type SwitchId = (typeof known)[number];

/** A layer of the props: its id and its name for the switch. */
export interface Layer {
  id: SwitchId;
  label: string;
}

/** The attributes of a part of the drawing; the group of a layer that is not on gets display none. */
export function attrsOf(part: Part, on: readonly string[]): Record<string, string> {
  const attrs: Record<string, string> = { ...part.a };
  const id = attrs["id"];
  if (part.t === "g" && id !== undefined && id.startsWith("ebene-")) {
    const layer = id.slice("ebene-".length);
    if (layer !== "umriss" && (!(known as readonly string[]).includes(layer) || !on.includes(layer)))
      attrs["display"] = "none";
  }
  return attrs;
}

/** The layers on after the learner has used the switch of one layer. */
export function toggled(on: readonly string[], id: string): string[] {
  return on.includes(id) ? on.filter((x) => x !== id) : [...on, id];
}

/** The sentence that names the layers on, in the order of the switches; `none` stands for no layer on. */
export function statusSentence(status: string, none: string, layers: readonly Layer[], on: readonly string[]): string {
  const names = layers.filter((layer) => on.includes(layer.id)).map((layer) => layer.label);
  return status.replace("{layers}", names.length ? names.join(", ") : none);
}

<script setup lang="ts">
// The outline of the body from the front, in which the learner switches layers (organ systems) on and off. It shows
// what a page explains: where the skeleton, the muscles, the digestive organs, the lungs, the heart with the blood
// vessels, the brain with the spinal cord and the nerves, the hormone glands or the organs of the immune system (lymph
// nodes, lymph vessels, thymus, spleen, bone marrow) lie in the body. It is no exercise, so it has no check; it is the picture that many pages of an explainer share.
// The drawing is src/images/koerper-gesamt.svg, generated into KoerperumrissAbwehrZeichnung.ts.
// Körperumriss aus lernapps/biologie-nerven (work), das auf biologie-kreislauf (#411) und biologie-koerper (#410)
// beruht; Ebene Abwehr ergänzt; eigene Zeichnung CC BY-SA 4.0, Oliver Jägle.
import { h, ref, computed } from "vue";
import { attrsOf, statusSentence, toggled } from "./KoerperumrissAbwehr.ts";
import { parts, type Part } from "./KoerperumrissAbwehrZeichnung.ts";

const props = defineProps<{
  /** What the drawing shows, for screen readers. */
  alt: string;
  /** The heading above the switches. */
  legend: string;
  /** The layers the learner can switch, each with its name for the switch. */
  layers: {
    id: "skelett" | "muskeln" | "verdauung" | "atmung" | "kreislauf" | "nerven" | "hormone" | "abwehr";
    label: string;
  }[];
  /** The layers that are on at the start. */
  shown: ("skelett" | "muskeln" | "verdauung" | "atmung" | "kreislauf" | "nerven" | "hormone" | "abwehr")[];
  /** The sentence that names the layers on, with {layers} for them; {none} is said when no layer is on. */
  status: string;
  /** The word for no layer on at all. */
  none: string;
}>();

const on = ref<string[]>([...props.shown]);
const sentence = computed(() => statusSentence(props.status, props.none, props.layers, on.value));

function toggle(id: string): void {
  on.value = toggled(on.value, id);
}

/** Renders a part of the drawing; a layer group of a switched-off layer gets display none. */
function render(part: Part): ReturnType<typeof h> {
  return h(part.t, attrsOf(part, on.value), part.c?.map(render));
}

/** The drawing as one SVG element. */
const Drawing = () =>
  h(
    "svg",
    { viewBox: "0 0 400 900", role: "img", "aria-label": props.alt, class: "koerper-svg", focusable: "false" },
    parts.map(render),
  );
</script>

<template>
  <div class="koerper-umriss">
    <fieldset class="koerper-schalter">
      <legend>{{ legend }}</legend>
      <label v-for="layer in layers" :key="layer.id" class="koerper-schalter-zeile">
        <input type="checkbox" :checked="on.includes(layer.id)" @change="toggle(layer.id)" />
        <span>{{ layer.label }}</span>
      </label>
    </fieldset>
    <Drawing />
    <p class="koerper-status" aria-live="polite">{{ sentence }}</p>
  </div>
</template>

<style scoped>
.koerper-umriss {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.koerper-schalter {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin: 0;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  color: var(--page-text);
}

.koerper-schalter-zeile {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
}

.koerper-schalter-zeile input {
  width: 1.25rem;
  height: 1.25rem;
}

.koerper-svg {
  width: 100%;
  max-width: 16rem;
  height: auto;
}

.koerper-status {
  margin: 0;
  color: var(--page-muted);
  text-align: center;
}
</style>

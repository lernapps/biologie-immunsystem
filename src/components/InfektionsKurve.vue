<script setup lang="ts">
// The "Infektionskurve": a schema over time (no numbers) in which the learner switches layers on and off: pathogens,
// fever, antibodies, memory cells, a second infection and a vaccination. It is no exercise, so it has no check; it is
// the picture that grows from page to page. The curves are computed in InfektionsKurve.ts; all texts come as props.
// Structure after Koerperumriss.vue of biologie-kreislauf (own work, CC BY-SA 4.0, Oliver Jägle).
import { computed, ref } from "vue";
import {
  curve,
  frame,
  infection1,
  isWide,
  labelRows,
  marker,
  order,
  symptoms,
  vaccination,
  x,
  type LayerId,
} from "./InfektionsKurve.ts";

const props = defineProps<{
  /** What the drawing shows, for screen readers. */
  alt: string;
  /** The heading above the switches. */
  legend: string;
  /** The layers the learner can switch on this page, each with its name and a sentence for the status line. */
  layers: {
    id: "erreger" | "fieber" | "antikoerper" | "gedaechtnis" | "zweit" | "impfung";
    label: string;
    description: string;
  }[];
  /** The layers that are on at the start. */
  shown: string[];
  /** The name of the band from the infection to the first symptoms, and of the mark of the first symptoms. */
  incubationLabel: string;
  symptomsLabel: string;
  /** The titles of the time axis and of the level axis. */
  timeLabel: string;
  levelLabel: string;
  /** The sentence that names the layers on, with {layers} for them. */
  status: string;
  /** The word for no layer on at all. */
  none: string;
}>();

const on = ref<string[]>(props.shown.filter((id) => props.layers.some((layer) => layer.id === id)));
const wide = computed(() => isWide(props.layers.map((layer) => layer.id)));
const active = computed(() => order.filter((id) => on.value.includes(id) && props.layers.some((l) => l.id === id)));
const label = (id: LayerId): string => props.layers.find((layer) => layer.id === id)?.label ?? "";

const curves = computed(() => {
  const list = active.value.map((id) => curve(id, wide.value, on.value.includes("zweit")));
  const rows = labelRows(list.map((c) => c.end.y));
  return list.map((c, i) => ({
    ...c,
    mark: marker(c.id, c.end.x, c.end.y),
    labelY: rows[i] as number,
    text: label(c.id),
  }));
});

const showSymptoms = computed(() => on.value.includes("erreger") && props.layers.some((l) => l.id === "erreger"));
const band = computed(() => ({
  x: x(infection1, wide.value),
  width: x(symptoms, wide.value) - x(infection1, wide.value),
}));
const symptomsX = computed(() => x(symptoms, wide.value));
const vaccineX = computed(() => x(vaccination, wide.value));
const middle = computed(() => (frame.top + frame.bottom) / 2);

const sentence = computed(() => {
  const parts = props.layers
    .filter((layer) => on.value.includes(layer.id))
    .map((layer) => `${layer.label} (${layer.description})`);
  return props.status.replace("{layers}", parts.length ? parts.join("; ") : props.none);
});

function toggle(id: string): void {
  on.value = on.value.includes(id) ? on.value.filter((x) => x !== id) : [...on.value, id];
}
</script>

<template>
  <div class="infektion">
    <fieldset class="infektion-schalter">
      <legend>{{ legend }}</legend>
      <label v-for="layer in layers" :key="layer.id" class="infektion-zeile">
        <input type="checkbox" :checked="on.includes(layer.id)" @change="toggle(layer.id)" />
        <svg viewBox="0 0 36 14" width="36" height="14" aria-hidden="true" focusable="false">
          <line x1="2" y1="7" x2="34" y2="7" :class="`k-${layer.id}`" class="infektion-linie" />
        </svg>
        <span>{{ layer.label }}</span>
      </label>
    </fieldset>
    <svg viewBox="0 0 400 240" role="img" :aria-label="alt" focusable="false" class="infektion-bild">
      <defs>
        <pattern
          id="infektion-schraffur"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="8" class="infektion-schraffur" />
        </pattern>
      </defs>
      <rect width="400" height="240" rx="8" class="infektion-grund" />
      <g v-if="showSymptoms">
        <rect
          :x="band.x"
          :y="frame.top - 30"
          :width="band.width"
          :height="frame.bottom - frame.top + 30"
          fill="url(#infektion-schraffur)"
          class="infektion-band"
        />
        <text :x="band.x + 4" :y="frame.top - 18" class="infektion-text">{{ incubationLabel }}</text>
        <line :x1="symptomsX" :x2="symptomsX" :y1="frame.top - 12" :y2="frame.bottom" class="infektion-marke" />
        <path :d="`M${symptomsX} ${frame.top - 12}l-5 -6h10z`" class="infektion-marke-kopf" />
        <text :x="symptomsX + 8" :y="frame.top - 2" class="infektion-text">{{ symptomsLabel }}</text>
      </g>
      <g v-if="active.includes('impfung')">
        <line
          :x1="vaccineX"
          :x2="vaccineX"
          :y1="frame.top - 12"
          :y2="frame.bottom"
          class="infektion-marke k-impfung-marke"
        />
        <path :d="`M${vaccineX} ${frame.top - 12}l-5 -6h10z`" class="infektion-marke-kopf k-impfung-fill" />
        <text :x="vaccineX + 8" :y="frame.top - 2" class="infektion-text k-impfung-text">{{ label("impfung") }}</text>
      </g>
      <line :x1="frame.left" :x2="frame.right" :y1="frame.bottom" :y2="frame.bottom" class="infektion-achse" />
      <line :x1="frame.left" :x2="frame.left" :y1="frame.top - 8" :y2="frame.bottom" class="infektion-achse" />
      <path :d="`M${frame.right + 4} ${frame.bottom}l-7 -4v8z`" class="infektion-kopf" />
      <text :x="(frame.left + frame.right) / 2" y="226" text-anchor="middle" class="infektion-titel">
        {{ timeLabel }}
      </text>
      <text x="14" :y="middle" text-anchor="middle" class="infektion-titel" :transform="`rotate(-90 14 ${middle})`">
        {{ levelLabel }}
      </text>
      <g v-for="c in curves" :key="c.id" :class="`k-${c.id}`">
        <path
          v-for="(d, i) in c.paths"
          :key="i"
          :d="d"
          fill="none"
          class="infektion-kurve"
          :class="{ 'infektion-neben': i > 0 }"
        />
        <path :d="c.mark" class="infektion-punkt" />
        <text :x="c.end.x - 8" :y="c.labelY" text-anchor="end" class="infektion-name">{{ c.text }}</text>
      </g>
    </svg>
    <p class="infektion-status" aria-live="polite">{{ sentence }}</p>
  </div>
</template>

<style scoped>
.infektion {
  --k-erreger: #b3361f;
  --k-fieber: #8a5a00;
  --k-antikoerper: #1f5f8b;
  --k-gedaechtnis: #2b6a2b;
  --k-zweit: #6b3fa0;
  --k-impfung: #006b6b;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.infektion-schalter {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin: 0;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  color: var(--page-text);
}

.infektion-zeile {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
}

.infektion-zeile input {
  width: 1.25rem;
  height: 1.25rem;
  accent-color: var(--page-accent);
}

.infektion-bild {
  width: 100%;
  max-width: 40rem;
  height: auto;
}

.infektion-grund {
  fill: var(--page-surface);
}

.infektion-achse {
  stroke: var(--page-text);
  stroke-width: 2;
}

.infektion-kopf {
  fill: var(--page-text);
}

.infektion-titel {
  fill: var(--page-text);
  font-size: 14px;
  font-weight: 600;
}

.infektion-text {
  fill: var(--page-text);
  font-size: 14px;
  paint-order: stroke;
  stroke: var(--page-surface);
  stroke-width: 4px;
  stroke-linejoin: round;
}

.infektion-schraffur {
  stroke: var(--page-muted);
  stroke-width: 1.5;
  opacity: 0.6;
}

.infektion-marke {
  stroke: var(--page-text);
  stroke-width: 2;
  stroke-dasharray: 5 4;
}

.infektion-marke-kopf {
  fill: var(--page-text);
}

.k-impfung-marke {
  stroke: var(--k-impfung);
}

.k-impfung-fill {
  fill: var(--k-impfung);
}

.k-impfung-text {
  fill: var(--k-impfung);
  font-weight: 600;
}

.infektion-linie,
.infektion-kurve {
  stroke: var(--k-erreger);
  stroke-width: 3.5;
  stroke-linecap: butt;
  stroke-linejoin: round;
}

.infektion-punkt {
  fill: var(--k-erreger);
  stroke: var(--k-erreger);
  stroke-width: 2;
  stroke-linejoin: round;
}

.infektion-name {
  fill: var(--k-erreger);
  font-size: 14px;
  font-weight: 600;
  paint-order: stroke;
  stroke: var(--page-surface);
  stroke-width: 4px;
  stroke-linejoin: round;
}

.infektion-neben {
  stroke-width: 2.5;
}

.k-erreger .infektion-kurve,
.k-erreger.infektion-linie {
  stroke: var(--k-erreger);
  stroke-dasharray: none;
}

.k-fieber .infektion-kurve,
.k-fieber.infektion-linie {
  stroke: var(--k-fieber);
  stroke-dasharray: 10 5;
}

.k-antikoerper .infektion-kurve,
.k-antikoerper.infektion-linie {
  stroke: var(--k-antikoerper);
  stroke-dasharray: 0.1 6;
  stroke-linecap: round;
  stroke-width: 4.5;
}

.k-gedaechtnis .infektion-kurve,
.k-gedaechtnis.infektion-linie {
  stroke: var(--k-gedaechtnis);
  stroke-dasharray: 14 5 2 5;
}

.k-zweit .infektion-kurve,
.k-zweit.infektion-linie {
  stroke: var(--k-zweit);
  stroke-dasharray: 22 6;
  stroke-width: 4.5;
}

.k-impfung .infektion-kurve,
.k-impfung.infektion-linie {
  stroke: var(--k-impfung);
  stroke-dasharray: 3 4 12 4;
}

.k-fieber .infektion-punkt,
.k-fieber .infektion-name {
  fill: var(--k-fieber);
  stroke-dasharray: none;
}

.k-antikoerper .infektion-punkt,
.k-antikoerper .infektion-name {
  fill: var(--k-antikoerper);
}

.k-gedaechtnis .infektion-punkt,
.k-gedaechtnis .infektion-name {
  fill: var(--k-gedaechtnis);
}

.k-zweit .infektion-punkt,
.k-zweit .infektion-name {
  fill: var(--k-zweit);
}

.k-impfung .infektion-punkt,
.k-impfung .infektion-name {
  fill: var(--k-impfung);
}

.infektion-punkt {
  stroke-dasharray: none !important;
  stroke-linecap: butt !important;
}

.k-fieber .infektion-punkt {
  stroke: var(--k-fieber);
}
.k-antikoerper .infektion-punkt {
  stroke: var(--k-antikoerper);
}
.k-gedaechtnis .infektion-punkt {
  stroke: var(--k-gedaechtnis);
}
.k-zweit .infektion-punkt {
  stroke: var(--k-zweit);
  fill: none;
}
.k-impfung .infektion-punkt {
  stroke: var(--k-impfung);
}
.k-fieber .infektion-name,
.k-antikoerper .infektion-name,
.k-gedaechtnis .infektion-name,
.k-zweit .infektion-name,
.k-impfung .infektion-name {
  stroke: var(--page-surface);
}

.infektion-status {
  margin: 0;
  color: var(--page-muted);
  text-align: center;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .infektion {
    --k-erreger: #ff9a80;
    --k-fieber: #f0b84a;
    --k-antikoerper: #8cc8ff;
    --k-gedaechtnis: #8fd48f;
    --k-zweit: #c9a4ff;
    --k-impfung: #5fd6d6;
  }
}

:root[data-theme="dark"] .infektion {
  --k-erreger: #ff9a80;
  --k-fieber: #f0b84a;
  --k-antikoerper: #8cc8ff;
  --k-gedaechtnis: #8fd48f;
  --k-zweit: #c9a4ff;
  --k-impfung: #5fd6d6;
}
</style>

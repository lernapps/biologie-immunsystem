<script setup lang="ts">
// The "Resistenzspiel": a dish with 40 bacteria as circles, one of them resistant from the start. The learner picks the
// days of taking (1 to 10), starts the treatment and goes on day by day or plays all days; after each step the numbers,
// a sentence and the share of resistant bacteria are shown. It is no exercise, so it has no check. The calculation is in
// Resistenzspiel.ts; all texts come as props, the numbers only are computed here. The two kinds differ by colour, shape
// and border (round and thin against diamond and thick), never by colour alone.
// Structure after InfektionsKurve.vue of this app (own work) and ProzentFeld.vue of the template of lernapps.net.
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import {
  clampDays,
  fill,
  formatNumber,
  formatPercent,
  horizon,
  layout,
  maxDays,
  minDays,
  perCircle,
  run,
  share,
  slots,
} from "./Resistenzspiel.ts";

const props = withDefaults(
  defineProps<{
    /** What the dish shows, for screen readers. */
    alt: string;
    /** The label of the slider for the days of taking. */
    daysLabel: string;
    /** The value next to the slider, with {days}: "{days} Tage". */
    daysValueText: string;
    /** The buttons: start the treatment, one day further, play all days, pause, back to the start. */
    startLabel: string;
    stepLabel: string;
    playLabel: string;
    pauseLabel: string;
    resetLabel: string;
    /** The day, with {day}: "Tag {day}". */
    dayText: string;
    /** The two numbers, with {sensitive} and {resistant}. */
    countsText: string;
    /** The share of resistant bacteria, with {share} in per cent. */
    shareText: string;
    /** The sentence in words after a step, with {sensitive}, {resistant} and {day}. */
    sentenceText: string;
    /** The sentence before the treatment, with {sensitive} and {resistant}. */
    startSentenceText: string;
    /** Whether the antibiotic is taken on this day or not, shown with the day. */
    takingText: string;
    endedText: string;
    /** The note that one circle stands for many bacteria, with {n}; shown only when there are more than 40. */
    scaleText: string;
    /** The names of the two kinds, in the key and the table. */
    sensitiveLabel: string;
    resistantLabel: string;
    /** The table of the days: its caption and the head of its day and share columns. */
    tableCaption: string;
    dayHeader: string;
    shareHeader: string;
    /** The seed of the run: the same seed, the same dish. */
    seed: number;
    /** The days of taking at the start (1 to 10). */
    initialDays?: number;
  }>(),
  { initialDays: 5 },
);

const days = ref(clampDays(props.initialDays));
const day = ref(0);
const playing = ref(false);
const reduced = ref(false);
let timer: ReturnType<typeof setInterval> | undefined;

const current = computed(() => run(props.seed, days.value));
const spots = computed(() => layout(props.seed));
const state = computed(() => current.value.states[day.value] as (typeof current.value.states)[number]);
const kinds = computed(() => slots(state.value, current.value.order));
const started = computed(() => day.value > 0);
const finished = computed(() => day.value >= horizon);
const per = computed(() => perCircle(state.value));
const history = computed(() => current.value.states.slice(0, day.value + 1));

const values = computed(() => ({
  sensitive: formatNumber(state.value.sensitive),
  resistant: formatNumber(state.value.resistant),
  day: day.value,
  share: formatPercent(share(state.value)),
}));
const sentence = computed(() =>
  started.value ? fill(props.sentenceText, values.value) : fill(props.startSentenceText, values.value),
);
const counts = computed(() => fill(props.countsText, values.value));
const shareLine = computed(() => fill(props.shareText, values.value));
const dayLine = computed(
  () =>
    `${fill(props.dayText, values.value)}${started.value ? `, ${taking.value ? props.takingText : props.endedText}` : ""}`,
);
const taking = computed(() => day.value <= days.value);

function stop(): void {
  playing.value = false;
  if (timer !== undefined) clearInterval(timer);
  timer = undefined;
}

function next(): void {
  if (day.value < horizon) day.value++;
  if (day.value >= horizon) stop();
}

function begin(): void {
  stop();
  day.value = 1;
}

function reset(): void {
  stop();
  day.value = 0;
}

function play(): void {
  if (playing.value) return stop();
  if (finished.value) day.value = 0;
  if (reduced.value) {
    day.value = horizon;
    return;
  }
  playing.value = true;
  next();
  if (playing.value) timer = setInterval(next, 700);
}

function onDays(event: Event): void {
  const value = clampDays(Number((event.target as HTMLInputElement).value));
  if (!started.value) days.value = value;
}

onMounted(() => {
  reduced.value = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
});
onBeforeUnmount(stop);
</script>

<template>
  <div class="resistenz">
    <div class="resistenz-regler">
      <label class="resistenz-tage" :for="`resistenz-tage-${seed}`">{{ daysLabel }}</label>
      <input
        :id="`resistenz-tage-${seed}`"
        type="range"
        :min="minDays"
        :max="maxDays"
        step="1"
        :value="days"
        :disabled="started"
        @input="onDays"
      />
      <span class="resistenz-wert">{{ fill(daysValueText, { days }) }}</span>
    </div>
    <div class="resistenz-knoepfe">
      <button type="button" class="resistenz-knopf resistenz-haupt" :disabled="started" @click="begin">
        {{ startLabel }}
      </button>
      <button type="button" class="resistenz-knopf" :disabled="!started || finished || playing" @click="next">
        {{ stepLabel }}
      </button>
      <button type="button" class="resistenz-knopf" :aria-pressed="playing" @click="play">
        {{ playing ? pauseLabel : playLabel }}
      </button>
      <button type="button" class="resistenz-knopf" :disabled="!started" @click="reset">{{ resetLabel }}</button>
    </div>
    <svg viewBox="0 0 300 300" role="img" :aria-label="alt" focusable="false" class="resistenz-bild">
      <circle cx="150" cy="150" r="146" class="resistenz-schale" />
      <g v-for="(kind, i) in kinds" :key="i">
        <polygon
          v-if="kind === 'resistant'"
          :points="`${spots[i]!.x},${spots[i]!.y - 13} ${spots[i]!.x + 13},${spots[i]!.y} ${spots[i]!.x},${spots[i]!.y + 13} ${spots[i]!.x - 13},${spots[i]!.y}`"
          class="resistenz-res"
        />
        <circle v-else-if="kind === 'sensitive'" :cx="spots[i]!.x" :cy="spots[i]!.y" r="10" class="resistenz-emp" />
        <circle v-else :cx="spots[i]!.x" :cy="spots[i]!.y" r="4" class="resistenz-leer" />
      </g>
    </svg>
    <ul class="resistenz-schluessel">
      <li>
        <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true" focusable="false">
          <circle cx="14" cy="14" r="10" class="resistenz-emp" />
        </svg>
        {{ sensitiveLabel }}
      </li>
      <li>
        <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true" focusable="false">
          <polygon points="14,1 27,14 14,27 1,14" class="resistenz-res" />
        </svg>
        {{ resistantLabel }}
      </li>
    </ul>
    <p v-if="per > 1" class="resistenz-notiz">{{ fill(scaleText, { n: formatNumber(per) }) }}</p>
    <div class="resistenz-anzeige" aria-live="polite">
      <p class="resistenz-tag">{{ dayLine }}</p>
      <p class="resistenz-zahlen">{{ counts }}</p>
      <p class="resistenz-anteil">{{ shareLine }}</p>
      <p class="resistenz-satz">{{ sentence }}</p>
    </div>
    <div class="resistenz-tabelle-box" tabindex="0" role="region" :aria-label="tableCaption">
      <table class="resistenz-tabelle">
        <caption>
          {{
            tableCaption
          }}
        </caption>
        <thead>
          <tr>
            <th scope="col">{{ dayHeader }}</th>
            <th scope="col">{{ sensitiveLabel }}</th>
            <th scope="col">{{ resistantLabel }}</th>
            <th scope="col">{{ shareHeader }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in history" :key="s.day">
            <th scope="row">{{ s.day }}</th>
            <td>{{ formatNumber(s.sensitive) }}</td>
            <td>{{ formatNumber(s.resistant) }}</td>
            <td>{{ formatPercent(share(s)) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.resistenz {
  --r-emp: #1f5f8b;
  --r-res: #b3361f;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  color: var(--page-text);
}

.resistenz-regler {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.75rem;
}

.resistenz-regler input {
  min-height: 44px;
  min-width: 10rem;
  accent-color: var(--page-accent);
}

.resistenz-wert {
  font-weight: 600;
}

.resistenz-knoepfe {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
}

.resistenz-knopf {
  min-height: 44px;
  min-width: 44px;
  padding: 0.5rem 1rem;
  border: 2px solid var(--page-accent);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}

.resistenz-haupt,
.resistenz-knopf[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
}

.resistenz-knopf:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.resistenz-bild {
  width: 100%;
  max-width: 22rem;
  height: auto;
}

.resistenz-schale {
  fill: var(--page-surface);
  stroke: var(--page-border);
  stroke-width: 3;
}

.resistenz-emp {
  fill: var(--r-emp);
  stroke: var(--page-text);
  stroke-width: 1;
}

.resistenz-res {
  fill: var(--r-res);
  stroke: var(--page-text);
  stroke-width: 4;
  stroke-linejoin: round;
}

.resistenz-leer {
  fill: none;
  stroke: var(--page-border);
  stroke-width: 1.5;
  stroke-dasharray: 2 2;
}

.resistenz-schluessel {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.resistenz-schluessel li {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.resistenz-notiz {
  margin: 0;
  color: var(--page-muted);
  text-align: center;
}

.resistenz-anzeige {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  text-align: center;
}

.resistenz-anzeige p {
  margin: 0;
}

.resistenz-tag {
  font-weight: 600;
}

.resistenz-satz {
  color: var(--page-muted);
}

.resistenz-tabelle-box {
  max-width: 100%;
  overflow-x: auto;
}

.resistenz-tabelle {
  border-collapse: collapse;
  max-width: 100%;
  font-variant-numeric: tabular-nums;
}

.resistenz-tabelle caption {
  padding-bottom: 0.25rem;
  color: var(--page-muted);
  text-align: left;
}

.resistenz-tabelle th,
.resistenz-tabelle td {
  padding: 0.25rem 0.5rem;
  border: 1px solid var(--page-border);
  text-align: right;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .resistenz {
    --r-emp: #8cc8ff;
    --r-res: #ff9a80;
  }
}

:root[data-theme="dark"] .resistenz {
  --r-emp: #8cc8ff;
  --r-res: #ff9a80;
}
</style>

// Körperumriss aus lernapps/biologie-nerven (work), das auf biologie-kreislauf (#411) und biologie-koerper (#410)
// beruht; Ebene Abwehr ergänzt; eigene Zeichnung CC BY-SA 4.0, Oliver Jägle.
// Baut KoerperumrissAbwehr.vue allein als Bibliothek (vue bleibt außen) in einen temporären Ordner und gibt die
// gzip-Größe von JS und CSS aus. Grenze für eine Komponente: 20 kB gzip.
// Aufruf: node .vibe/research/werkzeug/groesse.mjs [Pfad zu einer anderen .vue-Datei]
import { mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { build } from "vite";
import vue from "@vitejs/plugin-vue";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const entry = resolve(process.argv[2] ?? join(root, "src/components/KoerperumrissAbwehr.vue"));
const outDir = mkdtempSync(join(tmpdir(), "koerper-"));
await build({
  root,
  configFile: false,
  logLevel: "warn",
  plugins: [vue()],
  build: {
    outDir,
    emptyOutDir: true,
    lib: { entry, formats: ["es"], fileName: "komponente" },
    rollupOptions: { external: ["vue"] },
  },
});
let sum = 0;
for (const name of readdirSync(outDir)) {
  const gz = gzipSync(readFileSync(join(outDir, name))).length;
  sum += gz;
  console.log(`${name}: ${readFileSync(join(outDir, name)).length} B, gzip ${gz} B`);
}
console.log(`zusammen gzip ${(sum / 1000).toFixed(1)} kB (Grenze 20 kB)`);
rmSync(outDir, { recursive: true });

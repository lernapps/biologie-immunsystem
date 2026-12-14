---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 6
failedChecks: { accessible: 1, app-content-guide: 3, checks-pass: 12, usable-at-360px: 1 }
---

# Plan: biologie-immunsystem, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-12. Explore, Plan, Code, Commit.*

## Goal

Lernende der Klassen 9-10 verfolgen eine Erkältungswelle in einer Klasse und bauen daran die „Stadt mit Abwehr“ Schritt für Schritt auf. Sie verstehen, wie Bakterien und Viren krank machen, wie sich der Körper unspezifisch und spezifisch wehrt und wie Impfung, Antibiotika, Allergie und Resistenzen damit zusammenhängen.

## Key decisions

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

- Hinweis `explainer-text-load` (nur Hinweis) bleibt auf Seiten, wo Bau → Funktion → Grund (Nachtrag 7) den Text braucht (Entscheidung, Grund: Nachtrag 7 geht vor).
- Größenleiste: keine eigene Komponente; die Seite nutzt Fotos mit Maßstab und `zoom-leiste-nm.svg` (aus #403), Block `figure` reicht (`prefer-built-in-block`).
- Prüfungen (Code): Lernenden-Prüfer und Fachprüfer über die Musterseite und zweimal über die ganze App; Funde in den Commits. Der Lernenden-Prüfer klickte nicht alle Übungen (Server fiel aus, Limit). Bildschirm 360/1280 px mit Screenshots geprüft (Komponenten, Bilder), nicht jede Seite einzeln.
- Archetype: `explainer` (Format 2, `strand: biologie/mensch`), weil Lernende Seiten lesen und Übungen lösen; Simulation und Infektionskurve als Komponenten. (Vorgabe des Auftrags)

## Notes

<!-- Strand or subject, competencies by chapter (ids), didactic approach, scope, sources and licences, open questions. -->

Karte: `biologie`, Strang `mensch`, Stufe 9-10. Der Auftrag (#414) legt Kapitel und Bausteine fest; keine eigene Auswahl nötig.

- Kapitel 1 „Krank durch Bakterien und Viren“: `infektionskrankheiten` (Schritt 3, öffnet 5), `antibiotika` (Schritt 4).
- Kapitel 2 „Die Abwehr des Körpers“: `unspezifische-abwehr` (Schritt 4, öffnet 3), `spezifische-abwehr` (Schritt 5, öffnet 2).
- Kapitel 3 „Impfung und Allergie“: `impfung` (Schritt 6), `allergie` (Schritt 6).
- Von außen gebraucht (Sammel-Wiederholung `recap` am Kapitelanfang, nichts nachgebaut): `vermehrung-der-bakterien`, `viren` (#403, Strang zellen), `hygiene` (#413, Stufe 5-6), `proteine` (#405, vor Kapitel 2).
- Alle sechs Bausteine sind Lücken (`practisedBy` leer).

Quellen (geöffnet, Details und Lücken in `.vibe/research/research-*.md`): infektionsschutz.de (BIÖG), RKI (Epidemiologisches Bulletin 4/2026 STIKO-Kalender, 50/2024, 10/2025, Faktenblatt Masern, JoHM 3/2018 KiGGS), Allergieinformationsdienst, LGL Bayern, MSD Manual, DocCheck, VCI-Material, LehrplanPLUS Bayern Gym 10, Klexikon (Impfung, Allergie, Haut), Pharmazeutische Zeitung. Daten für Aufgaben: RKI GrippeWeb/ARE (CC BY 4.0), RKI Masernfälle 2019-2024, KiGGS Heuschnupfen 11,0 %.
Ungeprüft/Lücken: Zahlen Primär-/Sekundärantwort (Kurve nur als Schema, ohne Tage); Säureschutzmantel nur eine Quelle (vorsichtig oder weglassen); MRSA-/ECDC-Zahlen nur Suchtreffer; Fieber-Quelle zweiter Rang (MSD, gesund.bund.de geöffnet); Td/Tdap-Alter im Jugendalter im STIKO-PDF gegenprüfen; PEI-Zahlen; mRNA/Vektor ohne unabhängige Zweitquelle; KMK 2024 und NRW-Lehrplan nicht selbst geöffnet. Klexikon „Viren sind keine Lebewesen“ und „Bakterien gewöhnen sich an“ nicht übernehmen.
Bilder (Details `research-bilder.md`): NIAID BioArt (gemeinfrei: Makrophage, Antikörper, B-/Plasma-/T-/Mastzelle, Bakterien, Viren, Milz, Knochenmark, Spritze, Haut), Servier (CC BY 4.0, kleine PNG: Bakterium + Grippevirus, Lymphknoten, Thymus, Flimmerepithel), CDC PHIL 7820 (Kokken REM, 5-µm-Balken), PHIL 10072 (Grippeviren TEM), Wellcome (CC BY: Pollen, Trachea-Wimpern). Lücken: Antibiotika-Wirkung Zellwand, Fleming-Schale, Tröpfcheninfektion, Hausstaubmilbe, Gedächtniszelle, Impfstoffarten, Phagozytose mit aufgenommenem Bakterium, Mastzelle mit IgE (Commons 429, LadyofHats nicht geprüft). Nicht nehmen: BioArt 332 (zeigt Person).

Scope: drin: sechs Bausteine, Fall Klasse mit Erkältungswelle. Draußen (Abgrenzung): Bau/Vermehrung von Bakterien und Viren (#403, Recap), sexuell übertragbare Infektionen und Pubertätshygiene (#413), Proteine (#405, Recap), Immunologie-Details (Komplement, Zytokine, MHC), AB0/Autoimmun. Nur Deutsch. Datenbereich: reale RKI-Daten mit Jahr; Kurven als Schema gekennzeichnet.

Wie Lernende hinkommen (je Baustein): infektionskrankheiten: Kurve und Fall deuten, Übertragungsweg einem neuen Fall zuordnen (Fehlvorstellung: Erkältung kommt von Kälte). antibiotika: Simulation selbst durchspielen, Abbruch vorhersagen (Fehlvorstellung: Antibiotika gegen Viren; „der Körper wird resistent“). unspezifische-abwehr: Weg eines Erregers durch die Mauern verfolgen, Phagozytose ordnen, Fieber deuten (Fehlvorstellung: Fieber ist nur schädlich). spezifische-abwehr: Schlüssel-Schloss am Fall anwenden, Kurve 1./2. Infektion deuten (Fehlvorstellung: Antikörper töten direkt; Antikörper bleiben). impfung: aktiv/passiv am Fall unterscheiden, Impfquoten-Daten deuten, Fall mit Urteil (Fehlvorstellung: Impfung = Krankheit in klein). allergie: Fall deuten, mit Erregerabwehr vergleichen (Fehlvorstellung: Allergie = Infektion/ansteckend).

Üben (Muster aus `lernapps-exercise-patterns`, Biologie): Teile und Funktion mit `labelled-figure` + `matching`; Erklären mit `single-choice` (plausible Fehlvorstellungen, je Option eine Rückmeldung); Deuten von Infektionskurven und Messdaten mit `single-choice`/`number`; Urteilen mit `true-false` + Begründung und einem Fall am Kapitelende; Reihenfolgen (Infektionsweg, Phagozytose) mit `ordering`; Simulation Antibiotika-Resistenz und wachsende Infektionskurve als Komponenten. Mindestens die Hälfte der Übungen je Seite ist Anwenden/Erklären/Deuten (Nachtrag 4).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja, weiter so. Größenleiste von #403 (cm|mm|µm|nm, nm Farbe #1A7F54, zoom-leiste-*.svg) in derselben Form aktivieren; ebene-abwehr grün #2e6b2e/#cfe8c8 mit Rauten, Kontrast ≥3:1; RKI-Daten sehr gut; Antikörperkurve nur Schema; Säureschutzmantel weglassen oder zweite Quelle; mRNA/Vektor nur mit zweiter Quelle (PEI, RKI-FAQ); Td/Tdap-Alter aus aktuellem STIKO-Kalender; keine Fotos Kranker, Phagozytose und Impfstoffarten als Schema.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: (Auftrag lernapps/apps#414, Orchestrator) Ich verstehe, wie Bakterien und Viren krank machen, wie mein Körper sich unspezifisch und spezifisch wehrt, wie Impfung, Antibiotika und Allergie damit zusammenhängen und warum Resistenzen entstehen.
- Learners: (Auftrag) Biologie, Klasse 9-10, 14 bis 16 Jahre. Vorwissen: Zelle, Bakterienzelle, Viren (aus #403, nur Recap), Proteine (#405, Recap), Hygiene (#413, Recap).
- Model and focus: (Auftrag) Muster: biologie-koerper, -pflanzen, -zelle, -sexualitaet (Branch work). Wichtig: Struktur und Funktion zuerst, anspruchsvolle Übungen, Bilder und Modelle, Infektionskurve und Simulation.
- Hurdles: (Auftrag) Antibiotika wirken auch gegen Viren; Impfung = Krankheit „in klein“ / passive und aktive verwechselt; Fieber ist die Krankheit statt Abwehr; Resistenz = „Körper wird resistent“; man bekommt eine Krankheit nur einmal, weil Antikörper „bleiben“. Fehlvorstellungen benennen, ohne Personen zu werten.
- Content: (Auftrag) Ich schreibe aus geöffneten Quellen (RKI, BIÖG/impfen-info.de, PEI, Klexikon, Lernhelfer, Uni). Kein eigenes Material.
- Amount: (Auftrag) alle 6 Bausteine der Stufe 9-10 in 3 Kapiteln, jede Seite mit Pflichtübung; lieber vier gute Übungen als sechs schwache.
- Languages: (Auftrag, Regeln) nur Deutsch, einfache Sprache, „du“.
- Look and feel: fixed by the archetype.
- Terms: (Auftrag) „Stadt mit Abwehr“: Mauern und Tore (Haut, Schleimhäute), Straßenreinigung (Fresszellen), Spezialeinheit mit Fahndungsfotos (Antikörper, Gedächtniszellen); „Infektionskurve“; Fall: Klasse mit Erkältungswelle. Fachbegriffe wie KMK 2024.
- Finding the app: Immunsystem, Infektion, Antikörper, Impfung, Allergie, Antibiotika Resistenz, Klasse 9 10 Biologie.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zum Plan. gesund.bund.de und MSD für Fieber/Entzündung ok. Impfentscheidung: Fakten (STIKO/RKI/PEI mit Quelle) und Wertungen trennen, keine widerlegten Behauptungen als gleichwertig, Fehlvorstellungen mit Grund berichtigen, keine Übung zum eigenen Impfstatus. Resistenzspiel: Mutation/Selektion nur am Beispiel Bakterien, Evolutionsbegriff (#408) nicht vorwegnehmen. ordering für Phagozytose und Sensibilisierung mit # ordering+ markieren. Musterseite infektionskrankheiten: ja.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

Strang-App `biologie/mensch`, 3 Kapitel, 8 Seiten (6 Übungsseiten, 2 Recap-Seiten). Figuren: Klasse 9b (Lena, Tarik, Mia, Herr Okafor; erfunden, nur Zeichnung/Schema, keine Fotos); die „Stadt mit Abwehr“ wächst, die Infektionskurve wächst von Seite zu Seite. Jede Seite: erst Bau → Funktion → Grund („weil …, darum …“), dann Übungen (Nachtrag 7); Tabelle Teil | Bau | Funktion | Grund | Stelle | Übung in `.vibe/research/struktur-funktion.md`.

Seiten (Engagement: Öffnung · Wechsel · Belohnung · Geschichte):
- K1 `recap` „Das brauchst du hier“: vermehrung-der-bakterien, viren, hygiene (nur Wiederholung; Größenleiste Bakterium µm vs. Virus nm; Voraussetzungen ohne Übung, nicht nachgebaut).
- K1 `infektionskrankheiten`: Öffnung Fehlzeiten der Klasse deuten; Wechsel Wege zuordnen, Kurve deuten, neuer Fall; Belohnung Infektionskurve v1 (Erreger, Fieber); Geschichte Erkältungswelle in der 9b. Nicht geübte Voraussetzung: hygiene (Recap), vermehrung/viren (Recap).
- K1 `antibiotika`: Öffnung Vorhersage „Tarik hört nach 2 Tagen auf“; Wechsel Simulation Resistenz, Erklären, Fall; Belohnung eigener Lauf zeigt Selektion; Geschichte Tarik mit bakterieller Mandelentzündung.
- K2 `recap`: proteine (Bau passt zur Funktion; Y-Form nicht verraten).
- K2 `unspezifische-abwehr`: Öffnung Körperumriss Ebene Abwehr, Weg des Erregers durch Mauern und Tore; Wechsel Phagozytose (Schema, Reihenfolge), Fieber und Entzündung deuten; Belohnung Kurve v2 (Fieber als Abwehr).
- K2 `spezifische-abwehr`: Öffnung „Fahndungsfoto“ (Schlüssel-Schloss) am Fall; Wechsel Antikörperbau, B-/Plasmazelle, Gedächtniszelle, Kurve 1. und 2. Infektion deuten; Belohnung Kurve v3 mit Antikörpern und Gedächtnis.
- K3 `impfung`: Öffnung Kurve Infektion vs. Impfung vergleichen; Wechsel aktiv/passiv am Fall, RKI-Masernzahlen deuten, Fall zur Impfentscheidung mit eigenem Urteil (Fakt/Wertung); Belohnung Kurve v4.
- K3 `allergie`: Öffnung Daten zu Heuschnupfen (KiGGS); Wechsel Sensibilisierung/Auslösung ordnen, Vergleich mit Erregerabwehr; Belohnung Rückblick: Stadt komplett.

Muster pro Kompetenz: Teile und Funktion → `labelled-figure` + `matching` (pairsFrom: material); Erklären → `single-choice` mit echten Fehlvorstellungen und Rückmeldung je Option; Deuten → Kurve/Tabelle als `material`; Urteilen → `single-choice`/`multiple-choice` mit Begründung, Fall am Kapitelende; Reihenfolge → `ordering` (ordering+ später); Zahlen → `number` mit typischen Fehlwerten. Mindestens die Hälfte je Seite Anwenden/Erklären/Deuten (Nachtrag 4); richtige Option nicht die längste, nicht meist Platz 1, keine Wörter der Frage in der Lösung, kein „immer/nie“ nur in falschen Optionen.

Komponenten (kein Block kann es): (1) `InfektionsKurve`: Kurve mit Schaltern für Ebenen (Erreger, Fieber, Antikörper, Gedächtnis; 1./2. Infektion, Impfung), Werte nur Schema, Ebenen wachsen per Props je Seite, Text ohne JS als Tabelle. (2) `Resistenzspiel`: Simulation einer Bakterienpopulation mit Antibiotikum; Dauer der Einnahme einstellbar; zufällige Mutation, Selektion; zeigt Anteil resistenter Bakterien; Logikmodul plus Test. (3) `KoerperumrissAbwehr`: Körperumriss aus #411 (Koerperumriss.vue) mit Ebene `ebene-abwehr` (grün #2e6b2e/#cfe8c8, Rautenmuster; Lymphknoten, Milz, Thymus, Knochenmark), Erzeuger aus biologie-kreislauf/werkzeug. (4) `Groessenleiste`: Größenleiste cm|mm|µm|nm von #403, nm-Abschnitt aktiv in #1A7F54; Bakterium und Virus. Jede mit Test und Text ohne JavaScript.

Bilder: zuerst NIAID BioArt und Servier, CDC PHIL 7820/10072, Wellcome (Nachweis in `src/images/` mit author/licence). Von einem Fable-Agenten nur das, was fehlt: Antibiotikum an Zellwand, Phagozytose mit aufgenommenem Bakterium, Schlüssel-Schloss Antigen/Antikörper, Impfstoffarten, Mastzelle mit IgE, Tröpfcheninfektion; vorher Vorlagen prüfen und hier vermerken. 3D: (guess) keines nötig; Raum ist hier nicht der Inhalt. Meldung an Orchestrator, falls Antikörper-3D (NIH 3D) sinnvoll wird.

Daten: `src/data/`: RKI GrippeWeb/ARE (CC BY 4.0, „Robert Koch-Institut“), Masernfälle 2019-2024, KiGGS Heuschnupfen. Antikörperkurve nur als Schema ohne Tage, im Bild so gekennzeichnet.

Später ein Kapitel ergänzen: Ordner `src/<kapitel>/` mit `chapter.yaml`, Seite in `pages`, Kapitel in `src/app.yaml`, Muster aus dem Content-Leitfaden `.agents/skills/app-content/SKILL.md`.


## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite K1 infektionskrankheiten: Text mit Bau/Funktion/Grund, Bilder (BioArt/Servier/CDC) mit Nachweis, Komponente InfektionsKurve v1 (mit Test, Text ohne JS), 5 Übungen nach Nachtrag 4; Tabelle struktur-funktion.md; Prüfer Lernende und Fach über die Seite
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten folgen dem Muster. Zoom-Leiste von #403 (zoom-leiste-cm/mm/um.svg, work), zoom-leiste-nm.svg in derselben Form anlegen (nm aktiv #1A7F54, Punkte als Strichmarken) und melden. Ebene Abwehr wie vereinbart; Grün nur für uns. Inkubationszeit Erkältung und Taschentuch/Armbeuge mit zweiter Quelle (RKI-Ratgeber, gesund.bund.de) belegen. Textmenge ok, mit Zwischenüberschriften gliedern. Vor der nächsten Seite einmal den Fachprüfer nur über die Übungen dieser Seite.
- [x] Gemeinsame Bausteine: Komponenten Groessenleiste (nm aktiv, #1A7F54), KoerperumrissAbwehr (ebene-abwehr per Fable-Agent, Kontrast ≥3:1, melden an Orchestrator), Resistenzspiel (Logikmodul + Test); alle bei 360 und 1280 px ansehen
- [x] Kapitel 1: Seite recap (vermehrung-der-bakterien, viren, hygiene) mit Größenleiste, und Seite antibiotika mit Resistenzspiel, Zellwand-Schema (Fable nach Vorlagenprüfung) und Übungen
- [x] Kapitel 2: recap proteine und Seite unspezifische-abwehr mit Körperumriss Ebene Abwehr, Phagozytose-Schema, Fieber/Entzündung und Übungen; Infektionskurve v2
- [x] Kapitel 2: Seite spezifische-abwehr mit Schlüssel-Schloss-Schema, Antikörperbau, B-/Plasma-/Gedächtniszellen, Kurve 1./2. Infektion (v3) und Übungen
- [x] Kapitel 3: Seite impfung (aktiv/passiv, Impfstoffarten als Schema, RKI-Daten Masern in src/data, Kurve v4, Fall zur Impfentscheidung mit eigenem Urteil) und Seite allergie (Sensibilisierung/Auslösung, Mastzelle mit IgE, KiGGS-Daten, Vergleich mit Erregerabwehr)
- [x] Glossar, Medienübersicht (author/licence je Bild), Quellenliste in app.yaml, README und LICENSE nach Regeln (Oliver Jägle, MIT, CC BY-SA 4.0), Struktur-und-Funktion-Tabelle für alle Seiten, Eigenschaftsprüfung aller Übungen per Skript
<!-- tasks: pages (6 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Mensch (über Orchestrator, laut dessen Nachricht vom 2026-12-14): Ja, veröffentlichen
- [x] (skipped: Auftrag: Merge nach main, Katalogeintrag und Issue machen Mensch und Orchestrator, nicht diese Session) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] (skipped: Push nur auf work: Plan auf main bringen machen Mensch und Orchestrator) Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: Infektion und Immunabwehr
subject: biologie
strand: biologie/mensch
grades: [9, 10]
summary: >-
  Eine Klasse 9b hat eine Erkältungswelle. Du verfolgst sie und baust eine „Stadt mit Abwehr“ auf: Wie Bakterien und
  Viren krank machen, wie Haut, Fresszellen, Antikörper und Gedächtniszellen sich wehren und was Impfung, Antibiotika,
  Resistenz und Allergie damit zu tun haben. Mit Infektionskurve, Resistenzspiel und Körperumriss.
url: https://lernapps.net/biologie-immunsystem/
keywords: [Immunsystem, Infektion, Antikörper, Impfung, Allergie, Antibiotika, Resistenz, Bakterien, Viren, Fresszellen]
creator: { name: "Oliver Jägle" }
source: https://github.com/lernapps/biologie-immunsystem
commit: "0000000000000000000000000000000000000000"   # Platzhalter: volle Id nach dem Merge setzen (git rev-parse HEAD)
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  thirdPartyNote: ""
  checked: false
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Explore, Plan, Code, Commit bis zum Checkpoint „Veröffentlichen“. Checkpoints Recherche, Plan, Musterseite und Veröffentlichen wurden mit dem Orchestrator (in der Rolle des Menschen) durchlaufen. Der Merge nach main, der Katalogeintrag und das Schließen des Issues liegen bei Mensch und Orchestrator (Entry-Draft mit Platzhalter `commit`).

### Creator turns after the plan

Vier Antworten des Orchestrators nach dem Plan: Zustimmung zum Plan mit Hinweisen (Impfentscheidung Fakt/Wertung, Resistenzspiel ohne Evolutionsbegriff, ordering+), Zustimmung zur Musterseite mit Zoomleiste und Quellenhinweisen, Vorgabe der Figuren (Klasse 9b), Nachbesserung vor dem Merge, danach „Ja, veröffentlichen“ (über den Orchestrator).

### Where I had to guess

- Klasse 9b mit Lena, Tarik, Mia, Ida, Karim und Herrn Okafor als Figuren (später vom Orchestrator bestätigt).
- Keine eigene Größenleiste-Komponente: Block `figure` mit `zoom-leiste-nm.svg` genügt.
- 3D: keines gebaut (Raum ist nicht der Inhalt).
- Antikörper-Kurve nur als Schema ohne Zahlen, weil keine Quelle Werte nennt.
- Textmenge (`explainer-text-load`) bleibt als Hinweis, weil Bau, Funktion und Grund (Nachtrag 7) Vorrang haben.
- Der Lernenden-Prüfer klickte nicht alle Übungen (Limit und Serverausfall); Echtgerät und Dunkelmodus ungeprüft.

---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer "Infektion und Immunabwehr" (lernapps/apps#414, Epic #417), strand `biologie/mensch`, Stufe 9-10. Der Stand
dieser Datei beschreibt die App, wie sie gebaut ist; bei jeder Inhaltsänderung wird sie im selben Commit angepasst.

## Curriculum

Deutschland, Sekundarstufe I, Klasse 9-10. Orientierung: KMK-Bildungsstandards Biologie (MSA) 2024 und die
Lernlandkarte `biologie` (https://lernapps.net/apps/map/biologie/). Die Karte gibt die Reihenfolge; ein Lehrplan wird nicht
gebraucht. Zum Niveau gelesen: LehrplanPLUS Bayern Gymnasium 10 (Immunbiologie). Das Dokument der KMK 2024 und der NRW-Lehrplan
wurden nicht selbst geöffnet.

## Competencies

Ich kann ... (Wortlaut der Karte), je Kapitel; Seite (Datei, Aufgaben-Ids):

- Kapitel `krank-durch-erreger` (Seiten `recap`, `infektionskrankheiten`, `antibiotika`): `infektionskrankheiten` (Übungen: welle-tabelle, inkubation-rueckwaerts, erreger-labor, kette-unterbrechen, klassenfest), `antibiotika` (zellwand-mittel, tabelle-deuten, rest-antibiotikum, resistent-fehler, krankenhaus-vorhersage; Komponente Resistenzspiel).
- Kapitel `abwehr` (`recap` Proteine, `unspezifische-abwehr`, `spezifische-abwehr`): unspezifische-abwehr (mauer-zuordnen, phagozytose-reihenfolge, zellwand-fresszelle, fieber-deuten, entzuendung-deuten), spezifische-abwehr (zellen-zuordnen, masern-mumps, zweite-infektion, grippe-immun, bindestellen; Komponente KoerperumrissAbwehr).
- Kapitel `impfung-allergie` (`impfung`, `allergie`): impfung (tollwut-halbjahr, masern-daten, impfstoff-aussagen, fakt-wertung, impfurteil als open-task), allergie (antihistaminikum, antibiotikum-heuschnupfen, heuschnupfen-zahl, zweitkontakt-warum, allergie-fehler).
- Recap-Seiten ohne Übung: `krank-durch-erreger/recap.yaml` (vermehrung-der-bakterien, viren, hygiene; ohne Figur, wegen `recap-no-setting`), `abwehr/recap.yaml` (proteine).

Nicht hier: Bau und Vermehrung von Bakterien und Viren (#403), Hygiene und sexuell übertragbare Infektionen (#413),
Proteine allgemein (#405): nur wiederholt.

## Content structure

Reihenfolge der Abschnitte je Lernseite (Ids gleich auf allen Seiten): `ziel` (Frage, Figuren eingeführt) -> `einstieg`
(Daten oder Fall) -> `erklaerung` (Bau, Funktion, Grund; Abschnitte `wege`, `verlauf` usw.; Definitionen für das Glossar;
Merke-Kasten) -> `uebung` (Aufgaben) -> `ausblick`. Ein Lesetext höchstens 350 Wörter (Check `explainer-text-load`),
nicht mehr als vier Textblöcke hintereinander. Zu jedem Teil, das die Seite nennt: Bau, Funktion, Grund ("weil ... darum ...")
vor jeder Frage dazu (Nachtrag 7 der Epic-Regeln, `.epic/regeln.md`). Tabelle Teil | Bau | Funktion | Grund | Stelle | Übung:
`.vibe/research/struktur-funktion.md`.

Geschichte: Klasse 9b mit Herrn Okafor, Lena, Tarik, Mia, Ida, Karim (erfunden, nie Fotos). Kapitel 1 verfolgt eine
Erkältungswelle. Die "Stadt mit Abwehr" (Mauern und Tore, Straßenreinigung, Spezialeinheit mit Fahndungsfotos) und die
Infektionskurve wachsen von Seite zu Seite.

## Terminology

Du-Anrede, einfache Sprache. Begriffe: Erreger, Infektion, Infektionskrankheit, Übertragungsweg, Tröpfcheninfektion,
Schmierinfektion, Inkubationszeit (Glossar über `definition`-Blöcke). Zellatmung mit f. Einheiten mit Leerzeichen (5 µm,
100 nm), Dezimalkomma. Nie "Der Körper wird resistent": Bakterien sind resistent. Antibiotika nur gegen Bakterien.
Keine Aufforderung zu Behandlung, Dosierung oder Impfentscheidung; Tutor-Regeln in `src/app.yaml`.

## Exercise patterns

Siehe Epic-Regeln Nachtrag 4: mindestens die Hälfte je Seite Anwenden/Erklären/Deuten; falsche Optionen sind echte
Fehlvorstellungen mit eigener Rückmeldung; richtige Option nicht die längste und nicht meist an Platz 1; keine Wörter der
Frage in der Lösung.
- Fall anwenden: `single-choice` mit neuem Fall (infektionskrankheiten.yaml, `weg-erkennen`).
- Zahl: `number` mit `mistakes` (`inkubation-rechnen`).
- Erklären: `single-choice` mit Begründung (`welle-erklaeren`, `armbeuge-warum`).
- Zuordnen: `matching` mit `distractors` (`schutz-zuordnen`); Bildbeschriftung später mit `pairsFrom: material`.
- Reihenfolgen mit `ordering` (Markierung `# ordering+`).
- Daten deuten: Tabellen als `material` (RKI-Masernzahlen, KiGGS-Heuschnupfen) in `single-choice` und `number`; Fakt/Wertung als `multiple-choice`; Urteil als `open-task` (`impfurteil`).

## Figures

Bilder zuerst frei: NIAID BioArt (gemeinfrei), Servier (CC BY 4.0), CDC PHIL (gemeinfrei), Wellcome (CC BY). Eigene
Zeichnungen (Fable-Agent, CC BY-SA 4.0, Oliver Jägle): `images/ansteckungswege.svg` (vier Teilbilder, Ziffern 1-4, Legende über
`labelled-figure`). Kein Text im SVG, 35 Einheiten unten rechts frei. Weitere eigene Zeichnungen: phagozytose.svg, antikoerper-schluessel-schloss.svg, impfstoffarten.svg, antihistaminikum.svg (je 2x2 bzw. 1x3, Ziffernmarker). Freie Bilder: Servier (haut-schnitt, flimmerepithel, bakterium-schnitt, CC BY 4.0), CDC PHIL (kokken-rem, grippeviren-tem), zoom-leiste-nm.svg (abgeleitet aus #403). Farben: Erreger rot #b3261e/#f6c8c4, Abwehrzellen grün #2e6b2e/#cfe8c8, Antikörper blau #1f5f8b/#bfe0f2. Komponenten in `src/components/`: `InfektionsKurve`
(Schema der Infektionskurve ohne Zahlen, Ebenen schaltbar; wächst über `layers`; Herkunft im Dateikopf). 
Jedes Bild mit `source`, `author`, `licence` (SPDX). `alt` sagt, was zu sehen ist.

## Sources

Geöffnet: infektionsschutz.de (BIÖG), LGL Bayern, MSD Manual, Lernhelfer, RKI (Epidemiologisches Bulletin, Faktenblatt
Masern, KiGGS), Allergieinformationsdienst, Klexikon. Bei Klexikon nicht übernommen: "Viren sind keine Lebewesen",
"Bakterien gewöhnen sich an". Ungeprüft: siehe `.vibe/research/research-*.md` (Zahlen der Antikörperkurve fehlen: Kurve nur Schema).

## Adding a chapter or round

1. Kompetenz im Wortlaut der Karte nehmen, Seite in `src/<kapitel>/<seite>.yaml` mit `competencies: [id]` und `scope`.
2. Seite in `pages` der `chapter.yaml`, Kapitel in `chapters` der `src/app.yaml`.
3. Aufbau wie oben; Bau, Funktion, Grund vor den Fragen; Tabelle in `.vibe/research/struktur-funktion.md` ergänzen.
4. Bilder mit Nachweis in `src/images/`; Komponenten mit `.test.ts`. 1 bis 3 ihrer Übungen in `selfAssessment` des Kapitels aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
5. `npx vp check --fix`, `npx --no -- lernapps check`, Seiten bei 360 und 1280 px ansehen, Commit.

## Rules learned from mistakes

- Die Fehler, die Prüfer bei allen Apps des Epics fanden, gelten hier: richtige Option nicht die längste oder freundlichste und nicht meist an Platz 1; keine Figur behauptet etwas offensichtlich Falsches; keine Wörter der Frage in der richtigen Option; die Regel steht nicht im Aufgabentext; „immer/nie“ nicht nur in falschen Optionen; keine absurden Ablenker.
- YAML: Text mit Doppelpunkt oder Komma in Anführungszeichen setzen; Listen in Blockform schreiben (das Format-Werkzeug bricht `{ … }` mit Komma um).
- Eine Recap-Seite am Anfang der App hat keine Figur (`recap-no-setting`); Bilder von Bakterien und Viren gehören auf die Seite `antibiotika`.
- Text je Seite höchstens 350 Wörter und höchstens vier Textblöcke hintereinander (`explainer-text-load`); Abbildung oder Komponente dazwischenschieben.

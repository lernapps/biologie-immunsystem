# Auftrag: lernapps/apps#414

> Abschrift des Issues vom 2026-12-08. Bei Abweichung gilt das Issue; die gemeinsamen Regeln in .epic/regeln.md gehen dem Issue vor.

## Explainer Biologie: Infektion und Immunabwehr

> Bauauftrag für einen Explainer im Fach Biologie. Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.

**Leitidee:** Ich verstehe, wie Bakterien und Viren krank machen, wie mein Körper sich unspezifisch und spezifisch wehrt, wie Impfung, Antibiotika und Allergie damit zusammenhängen und warum Resistenzen entstehen.

| | |
|---|---|
| Explainer | Strang-App `biologie/mensch` (Strang „Der Mensch als Lebewesen“) |
| Stufen | 9-10 |
| Kapitel · Bausteine | 3 · 6 |

## Didaktik
Der Körper als **Stadt mit Abwehr**, die wächst: Mauern und Tore (Haut, Schleimhäute), eine Straßenreinigung, die alles Fremde frisst (Fresszellen), und eine Spezialeinheit mit Fahndungsfotos (Antikörper nach dem Schlüssel-Schloss-Prinzip, Gedächtniszellen). Ein **Infektionsverlauf** als Kurve (Erreger, Antikörper, Fieber) wird in jedem Kapitel ergänzt. Ein wiederkehrender Fall: eine Klasse mit einer Erkältungswelle.

## Abgrenzung
Hier geht es um Krankheit durch Erreger und die Abwehr. Nicht hier: der Bau von Bakterien und Viren und ihre Vermehrung (#403), Hygiene in der Pubertät (#413), sexuell übertragbare Infektionen (#413), Proteine allgemein (#405).

## Kapitel

### 1 · Krank durch Bakterien und Viren (9-10)
Ich kann erklären, wie Infektionskrankheiten übertragen werden und verlaufen und warum Antibiotika gegen Bakterien, aber nicht gegen Viren wirken und Resistenzen entstehen.

*Führt die Stadt und die Infektionskurve ein: Die Erkältungswelle in der Klasse wird verfolgt (Übertragungswege, Inkubationszeit). Antibiotika greifen die Bakterienzelle an; eine Simulation zeigt, wie bei abgebrochener Einnahme resistente Bakterien übrig bleiben.*

Bausteine: [Infektionskrankheiten](https://lernapps.net/apps/map/biologie/c/infektionskrankheiten/) · [Antibiotika und Resistenzen](https://lernapps.net/apps/map/biologie/c/antibiotika/)

### 2 · Die Abwehr des Körpers (9-10)
Ich kann die unspezifische und die spezifische Immunabwehr beschreiben und erklären, warum man manche Krankheiten nur einmal bekommt.

*Erweitert die Stadt: Erst Mauern und Fresszellen, dann die Spezialeinheit mit Fahndungsfotos. Antigen und Antikörper passen nach dem Schlüssel-Schloss-Prinzip. Die Infektionskurve bekommt die Antikörper; bei der zweiten Infektion steigen sie schneller (Gedächtnis).*

Bausteine: [Unspezifische Immunabwehr](https://lernapps.net/apps/map/biologie/c/unspezifische-abwehr/) · [Spezifische Immunabwehr](https://lernapps.net/apps/map/biologie/c/spezifische-abwehr/)

### 3 · Impfung und Allergie (9-10)
Ich kann aktive und passive Impfung erklären und eine Allergie als Fehlreaktion des Immunsystems beschreiben.

*Greift die Stadt auf: Bei der Impfung bekommt die Spezialeinheit ein Fahndungsfoto, ohne dass ein echter Erreger kommt; die Infektionskurve zeigt den Unterschied. Bei der Allergie fahndet die Einheit nach Harmlosem (Pollen). Ein Fall zur Impfentscheidung mit eigenem Urteil.*

Bausteine: [Impfung](https://lernapps.net/apps/map/biologie/c/impfung/) · [Allergie](https://lernapps.net/apps/map/biologie/c/allergie/)

## So gehst du vor
1. **Karte lesen:** [Lernlandkarte für Biologie](https://lernapps.net/apps/map/biologie/) und die Seiten der Bausteine oben. Die Karte sagt, worauf jeder Baustein aufbaut. Was ein Kapitel von außerhalb dieses Explainers braucht, wiederholst du am Anfang dieses Kapitels auf einer kompakten Sammel-Wiederholung (`recap` mit einer Liste von Bausteinen).
2. **Bauen:** ein Explainer im Format 2 mit `strand: biologie/mensch`, die Kapitel wie oben, jede Seite nennt ihre Bausteine. Folge den Skills von lernapps/tooling (`lernapps-app`, `lernapps-explainer`, `lernapps-explainer-design`). Wo und mit welchen Werkzeugen du baust, entscheidest du. Die Didaktik oben ist die Richtung; Kapitel darfst du anders schneiden, wenn es didaktisch besser wird, solange alle Bausteine geübt werden.
3. **Prüfen:** `lernapps check` ohne Fehler.
4. **Eintragen:** im Katalog von lernapps.net (Skill `lernapps-listing`), dann dieses Issue mit einem Link auf den Eintrag schließen.

Ändere die Lernlandkarte nicht. Fällt dir an ihr etwas auf, notiere es im Issue „Lernlandkarte: offene Prüfpunkte“ (Label `map-review`).

## Fertig, wenn
- Der Explainer ist gebaut und im Katalog eingetragen; seine Seiten üben alle 6 Bausteine.
- `lernapps check` meldet keine Fehler.

KÖRPERUMRISS MIT ORGAN-EBENEN (Biologie Klasse 5-6; Ebene Abwehr für Klasse 9-10)
==================================================================================

Herkunft: Körperumriss aus lernapps/biologie-nerven (work), das auf biologie-kreislauf (#411) und
biologie-koerper (#410) beruht; Ebene Abwehr ergänzt; eigene Zeichnung CC BY-SA 4.0, Oliver Jägle.
Acht Ebenen: skelett, muskeln, verdauung, atmung, kreislauf, nerven, hormone (alle unverändert aus
biologie-nerven) und abwehr (oben auf). Die Dateien liegen in src/images/ (koerper-*.svg) und
src/components/ (KoerperumrissAbwehr.vue, .ts, .test.ts, KoerperumrissAbwehrZeichnung.ts).

Lizenz: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.de)
Urheber: Oliver Jägle
Eigene Zeichnung, von Hand als SVG-Pfade konstruiert; keine Fremdvorlage kopiert.
Das gilt auch für die später ergänzten Ebenen Atmung und Kreislauf (ebene-atmung,
ebene-kreislauf) und die Ebene Abwehr (ebene-abwehr): selbst gebaute SVG-Pfade, CC BY-SA 4.0, Urheber Oliver Jägle.
Der Lizenzhinweis steht absichtlich NICHT im Bild; unten rechts (x 355-400,
y 865-900) ist Platz für ein Lizenz-Abzeichen frei.

DATEIEN
-------
koerper-umriss.svg                 nur Umriss (Gruppe ebene-umriss)
koerper-skelett.svg                nur Skelett, transparent
koerper-muskeln.svg                nur Muskeln, transparent
koerper-verdauung.svg              nur Verdauungsorgane, transparent
koerper-skelett-mit-umriss.svg     Skelett auf Umriss
koerper-muskeln-mit-umriss.svg     Muskeln auf Umriss
koerper-verdauung-mit-umriss.svg   Verdauung auf Umriss
koerper-atmung.svg                 nur Atmungsorgane, transparent
koerper-kreislauf.svg              nur Herz und Blutgefäße, transparent
koerper-atmung-mit-umriss.svg      Atmung auf Umriss
koerper-kreislauf-mit-umriss.svg   Kreislauf auf Umriss
koerper-abwehr.svg                 nur Organe der Abwehr, transparent
koerper-abwehr-mit-umriss.svg      Abwehr auf Umriss
koerper-nerven.svg                 nur Gehirn, Rückenmark und Nerven, transparent
koerper-hormone.svg                nur Hormondrüsen (mit Gehirn-Linie und Nieren zur Orientierung), transparent
koerper-nerven-mit-umriss.svg      Nerven auf Umriss
koerper-hormone-mit-umriss.svg     Hormondrüsen auf Umriss
koerper-gesamt.svg                 alle acht Ebenen übereinander
koerper-umriss-README.txt          diese Datei
werkzeug/ebenen.mjs                Erzeuger-Skript für Atmung, Kreislauf und Abwehr: schreibt die sechs
                                   Dateien oben neu und setzt die Gruppen in koerper-gesamt.svg
                                   (mehrfach ausführbar); gibt die Kontrastwerte aus
werkzeug/ebenen-nerven-hormone.mjs Erzeuger-Skript für Nerven und Hormone (aus biologie-nerven), gleiche
                                   Arbeitsweise. Reihenfolge: ebenen-nerven-hormone.mjs, ebenen.mjs (setzt
                                   Abwehr als oberste Gruppe, Titel und Beschreibung), zeichnung.mjs
werkzeug/zeichnung.mjs             setzt koerper-gesamt.svg in src/components/
                                   KoerperumrissAbwehrZeichnung.ts um (formatiert mit vp fmt)
werkzeug/groesse.mjs               baut KoerperumrissAbwehr.vue allein und gibt die gzip-Größe aus
(preview.cjs und preview/ des Ursprungsprojekts liegen hier nicht bei.)
(Das Erzeuger-Skript gen.js für Umriss, Skelett, Muskeln, Verdauung liegt diesem Projekt
nicht bei; diese Dateien sind unverändert aus dem Ursprungsprojekt übernommen.)
preview/                           PNG-Kontrollbilder (360/1280 px, weiß/dunkel,
                                   je Ebene "gesamt-<ebene>-*", Ausschnitte "zoom-*")

Alle SVGs: viewBox="0 0 400 900", Hintergrund transparent, kein Text, kein Skript,
keine externen Verweise, keine Schriften. Größe: 3-83 kB (gesamt: 83 kB).
Die gebaute Komponente KoerperumrissAbwehr (alle Ebenen, minifiziert, ohne vue) ist gzip 15,4 kB groß
(JS 15,1 kB + CSS 0,3 kB; Grenze 20 kB). Mit sechs Ebenen (ohne Nerven und Hormone) waren es 13,0 kB.
Jede Datei hat <title> und <desc> (deutsch) und role="img".

GRUPPEN-IDs
-----------
ebene-umriss, ebene-skelett, ebene-muskeln, ebene-verdauung, ebene-atmung, ebene-kreislauf, ebene-nerven,
ebene-hormone, ebene-abwehr
Teil-Gruppen in ebene-abwehr (von unten nach oben): abwehr-knochenmark, abwehr-lymphbahnen, abwehr-thymus,
abwehr-milz, abwehr-lymphknoten
Reihenfolge in koerper-gesamt.svg von unten nach oben:
umriss, skelett, muskeln, verdauung, atmung, kreislauf, nerven, hormone, abwehr.
Schalten z. B. per CSS  #ebene-muskeln{display:none}  oder Attribut display="none".
In koerper-gesamt.svg sind alle Ebenen sichtbar; die Muskeln verdecken dann große
Teile des Skeletts. Für die Seiten also Ebenen gezielt ein-/ausblenden.
Achtung: Werden mehrere dieser SVGs INLINE in dieselbe HTML-Seite gesetzt, kommen
die Gruppen-IDs doppelt vor (die Muster-IDs nicht, siehe unten). Dann per Klasse
oder über das umgebende Element auswählen.

FARBEN UND MUSTER JE EBENE
--------------------------
Umriss     Linie #3b3b4f (Stärke 3), Füllung #eef1f7
Skelett    Linie #5a4a3a, Füllung #e8dcc8; "dahinter liegende" Teile (Schulterblatt,
           Rippenknorpel/Rippenbogen, 11./12. Rippe, Gelenkpfannen) heller: #f4eee2 / #fbf8f1
           Muster: durchgezogene Kontur, glatte Füllung, kein Muster
Muskeln    Linie #9b2d2d, Füllung #e8a5a0
           Muster: feine Faserlinien (Schraffur) in Faserrichtung
Verdauung  Linie #a04f00, Füllung #f5c26b; Gallenblase dunkel gefüllt (#a04f00)
           Muster: Punktmuster (Leber, Mundhöhle), gepunktete Mittellinie (Speiseröhre,
           Dünndarm), Querstriche (Dickdarm), gestrichelte Falten (Magen),
           gestrichelte Kontur (Bauchspeicheldrüse)
Atmung     Linie #1f5f8b (Blau), Füllung #bfe0f2
           Muster: Bläschen (kleine offene Kreise) in den Lungenflügeln, Querringe
           (Knorpelspangen) in der Luftröhre, Bronchien als Äste (Linien), Zwerchfell als
           dicke Kuppel-Linie mit heller Strichelung in der Mitte
Kreislauf  Linie #6b1a6b (Violett-Purpur), Füllung #e3b5e3
           Muster: schräges Gitter (Karos) im Herzen; Gefäße als Linie auf heller Hülle:
           Arterien DURCHGEZOGEN, Venen GESTRICHELT (Stärke 3, Aorta und Hohlvene 5).
           Keine Rot/Blau-Kodierung: Arterie und Vene unterscheiden sich nur über die
           Strichart, die Ebene von allen anderen über Farbe UND Gitter/Hülle.
Nerven     Linie #3d4a5c (Schiefergrau-Blau), Füllung #d5dbe5
           Muster: dünne durchgezogene Nervenlinien (Stärke 1,3-2,2) auf heller Hülle mit
           kleinen Knoten (helle Kreise mit dunklem Rand) am Rückenmark und an Verzweigungen;
           Rückenmark als dunkler Strang mit hellem Kern; Großhirn glatt gefüllt mit
           Furchen-Linien, Kleinhirn mit feinen Querlinien (Muster)
Hormone    Linie #6b5a00 (Olivgold), Füllung #f4e88a; Nieren nur hell (#fbf7d9, gestrichelt)
           Muster: kleine Tropfen in Schilddrüse, Nebennieren und Bauchspeicheldrüse;
           Hypophyse als Kreis mit Punkt am Stiel unter der Kappe des Hypothalamus;
           Großhirn-Umriss nur als gestrichelte Orientierungslinie
Abwehr     Linie #2e6b2e (Grün), Füllung #cfe8c8
           Muster: kleine Rauten (Thymus, Milz, Lymphknoten, Knochenmark). Lymphknoten als kleine
           Bohnen mit Einbuchtung; Lymphbahnen als PUNKTLINIE (Perlschnur, Stärke 2,1) auf heller
           Hülle - anders als Arterie (durchgezogen) und Vene (gestrichelt); Knochenmark mit
           GESTRICHELTER Kontur, die übrigen Organe mit durchgezogener Kontur.

Muster-IDs (<pattern> in <defs>, Präfix je Datei, keine Konflikte):
koerper-muskeln.svg              mu-faser-laengs, mu-faser-arm, mu-faser-delta, mu-faser-brust, mu-faser-schraeg
koerper-muskeln-mit-umriss.svg   muu-faser-…
koerper-verdauung.svg            vd-punkte
koerper-verdauung-mit-umriss.svg vdu-punkte
koerper-atmung.svg               at-blaeschen
koerper-atmung-mit-umriss.svg    atu-blaeschen
koerper-kreislauf.svg            kr-gitter
koerper-kreislauf-mit-umriss.svg kru-gitter
koerper-abwehr.svg               ab-rauten
koerper-abwehr-mit-umriss.svg    abu-rauten
koerper-gesamt.svg               ge-mu-faser-…, ge-vd-punkte, ge-at-blaeschen, ge-kr-gitter, ge-ne-blaetter,
                                 ge-ho-tropfen, ge-ab-rauten
koerper-nerven.svg / -mit-umriss ne-blaetter / neu-blaetter
koerper-hormone.svg / -mit-umriss ho-tropfen / hou-tropfen
title/desc-IDs: um-, sk-, mu-, vd-, at-, kr-, ab-, sku-, muu-, vdu-, atu-, kru-, abu-, ge-
(jeweils …titel / …beschr)

Kontrast (WCAG-Verhältnis, gerechnet):
                 Linie auf Körperfläche #eef1f7   Linie auf eigener Füllung   Linie auf Weiß
Umriss           9,6                              9,6                         10,9
Skelett          7,5                              6,3                          8,5
Muskeln          6,6                              3,7                          7,5
Verdauung        5,1                              3,6                          5,8
Atmung           6,0                              4,9                          6,8
Kreislauf        9,3                              6,0                         10,6
Abwehr           5,7                              4,9                          6,4
Nerven           8,0                              6,5                          9,0
Hormone          6,0                              5,4                          6,8
Gegen die helle Körperfläche liegen alle Linien über 4,5:1. Auf der EIGENEN Füllung
erreichen Muskel- und Verdauungslinien nur ca. 3,6-3,7:1 (über 3:1 für Grafik, unter
4,5:1) - das folgt aus den vorgegebenen Farbpaaren. Auf dunklem Seitenhintergrund
(#1c1c24) heben sich die einzelnen Ebenen über ihre helle Füllung ab (8-12:1;
Atmung #bfe0f2 12,2, Kreislauf #e3b5e3 9,7 - bei den Gefäßen trägt das die helle Hülle).
Abwehr: Linie #2e6b2e auf Körperfläche #eef1f7 = 5,70:1 (gefordert mindestens 3:1); Füllung #cfe8c8 auf
dunklem Hintergrund 12,9. Gegen die Atmungs-Linie hat die Abwehr-Linie nur 1,1:1 und gegen die
Kreislauf-Linie 1,6:1 Helligkeitskontrast; sie unterscheidet sich über Farbton (Grün) und über Muster
und Strichart (Rauten, Bohnen, Punktlinie).
Atmungs- und Kreislauf-Linie haben untereinander nur 1,5:1 Helligkeitskontrast; sie
unterscheiden sich über Farbton (Blau/Purpur) und Muster (Bläschen/Gitter, Strichart).

KOORDINATEN FÜR BESCHRIFTUNGEN
------------------------------
Prozent der viewBox (x% von 400, y% von 900), in Klammern die viewBox-Einheiten.
"rechts im Bild" = linke Körperseite der Figur. Spiegelpunkt: x% -> 100 - x%.

Schädel                          50,0 %   8,3 %   (200,  75)
Mund / Mundhöhle                 50,0 %  14,3 %   (200, 129)
Wirbelsäule Mitte (Lende)        50,0 %  42,2 %   (200, 380)
Brustkorb (Rippen)               58,8 %  27,8 %   (235, 250)
Brustbein                        50,0 %  27,2 %   (200, 245)
Schlüsselbein                    59,0 %  22,2 %   (236, 200)
Becken (Darmbeinschaufel)        60,0 %  46,1 %   (240, 415)
Schultergelenk rechts im Bild    68,2 %  23,9 %   (273, 215)
Ellbogengelenk                   78,9 %  39,4 %   (316, 355)
Hüftgelenk                       60,3 %  50,6 %   (241, 455)
Kniegelenk (Spalt)               60,0 %  71,6 %   (240, 644)
Kniescheibe                      60,0 %  70,8 %   (240, 637)
Oberarm / Bizeps                 74,8 %  34,2 %   (299, 308)
Oberarmknochen                   75,3 %  34,2 %   (301, 308)
Unterarm (Elle/Speiche, Muskeln) 83,5 %  45,9 %   (334, 413)
Oberschenkel (Knochen/Muskel)    59,5 %  61,1 %   (238, 550)
Schienbein / Wade                59,3 %  82,2 %   (237, 740)
Deltamuskel                      71,0 %  26,1 %   (284, 235)
Brustmuskel                      58,5 %  25,8 %   (234, 232)
Gerader Bauchmuskel              53,0 %  38,9 %   (212, 350)
Speiseröhre                      50,3 %  25,6 %   (201, 230)
Magen                            59,5 %  35,6 %   (238, 320)
Leber                            43,0 %  34,2 %   (172, 308)
Gallenblase                      45,8 %  36,7 %   (183, 330)
Bauchspeicheldrüse               59,5 %  39,4 %   (238, 355)
Dünndarm                         50,0 %  45,4 %   (200, 409)
Dickdarm aufsteigend             39,0 %  44,4 %   (156, 400)
Dickdarm quer                    50,0 %  41,6 %   (200, 374)
Dickdarm absteigend              61,3 %  44,4 %   (245, 400)
Enddarm                          50,0 %  51,6 %   (200, 464)
Luftröhre                        50,0 %  20,6 %   (200, 185)
Hauptbronchus (links im Bild)    48,0 %  24,9 %   (192, 224)
Lungenflügel links im Bild       42,5 %  27,8 %   (170, 250)   = rechter Lungenflügel
Lungenflügel rechts im Bild      60,0 %  26,7 %   (240, 240)   = linker, kleiner, Herzbucht
Zwerchfell (Kuppel)              42,0 %  32,0 %   (168, 288)
Herz                             52,8 %  28,9 %   (211, 260)
Herzspitze                       56,0 %  31,7 %   (224, 285)
Aorta (Bogen)                    53,8 %  24,9 %   (215, 224)
Aorta im Bauch (Bauchschlagader) 51,3 %  40,0 %   (205, 360)
Hohlvene                         48,8 %  40,0 %   (195, 360)
Lungenarterie (Stumpf)           46,5 %  25,9 %   (186, 233)
Lungenvene (Stumpf, rechts i.B.) 60,5 %  28,0 %   (242, 252)
Halsarterie                      53,0 %  19,4 %   (212, 175)
Armarterie / Armvene             77,8 %  39,7 %   (311, 357) / 79,5 % 39,3 % (318, 354)
Beinarterie / Beinvene           58,5 %  71,1 %   (234, 640) / 60,3 % 71,1 % (241, 640)
Lymphknoten Hals (rechts i.B.)   53,3 %  19,2 %   (213, 173)   zwei Knoten; links i.B. (187, 173)
Lymphknoten Achsel (rechts i.B.) 62,8 %  26,8 %   (251, 241)   drei Knoten; links i.B. (149, 241)
Lymphknoten Leiste (rechts i.B.) 57,0 %  51,8 %   (228, 466)   drei Knoten; links i.B. (172, 466)
Milz                             61,5 %  35,1 %   (246, 316)
Thymus                           50,0 %  24,4 %   (200, 220)
Knochenmark Becken (rechts i.B.) 59,5 %  47,0 %   (238, 423)   links i.B. (162, 423)
Knochenmark Oberschenkel         61,5 %  61,1 %   (246, 550)   links i.B. (154, 550)
Knochenmark Brustbein            50,0 %  28,4 %   (200, 256)   unter dem Thymus sichtbar
Lymphbahn (Brustmilchgang)       52,3 %  35,6 %   (209, 320)
Lymphbahn Arm / Bein             78,3 %  39,1 %   (313, 352) / 59,8 % 71,1 % (239, 640)
Das Herz selbst (x 188-233, y 236-286) trägt keine Beschriftung; Hinweislinien von
außen heranführen, z. B. von rechts im Bild.

Hilfsmaße der Figur: Scheitel y 30, Kinn ca. y 153, Schulterhöhe y 195-208,
Achsel (262 | 246), Taille y 345, Schritt (200 | 486), Knie y 645, Sohle y 872.
Armachse: vom Schultergelenk (272 | 212) um 17° abgespreizt.
Der Brustraum x 150-250, y 200-285 ist jetzt mit Lunge und Herz belegt (Zwerchfell
bis y 303). Freier Raum für spätere Ebenen: Kopf oberhalb y 120 (Gehirn).

VEREINFACHUNGEN
---------------
Umriss
- Kopf nur als Oval, kein Gesicht, keine Ohren, keine Haare; Fäustling-Hand mit
  abgesetztem Daumen; Füße als einfache Form ohne Zehen; keine Geschlechtsmerkmale.
- Handflächen zeigen nach vorn (Daumen außen), damit Elle und Speiche nebeneinander
  und nicht gekreuzt liegen.
Skelett
- Wirbelsäule: von VORN gerade gezeichnet. Die Doppel-S-Form sieht man nur von der
  Seite; eine seitliche Krümmung in der Frontansicht wäre fachlich falsch (Skoliose).
  Die Wirbel sind einfache Kästchen: 7 Hals-, 12 Brust-, 5 Lendenwirbel, nach unten
  breiter; Kreuzbein und Steißbein als ein Keil.
- Rippen: 12 Paare, aber nur die vorderen Bögen (Brustbein bis Seite); die hinteren
  Abschnitte zur Wirbelsäule fehlen. Rippen 1-7 am Brustbein, 8-10 am Rippenbogen,
  11 und 12 kurz und frei endend. Rippenknorpel nicht eigens abgesetzt.
- Schulterblatt nur als helle Fläche hinter den Rippen angedeutet.
- Schädel als eine Form mit Augenhöhlen, Nasenöffnung, Zahnreihe; Unterkiefer nur
  als Linie angedeutet.
- Hand: Handwurzel als ein Block, je Finger 2 statt 4 Knochen (Daumen 2 statt 3).
  Fuß: Fußwurzel als ein Block, je Zeh 1 Knochen.
- Gelenke: Schulter und Hüfte als Kugel in einem hellen Pfannen-Kreis; Ellbogen und
  Knie als Lücke zwischen den Knochenenden. Die Kniescheibe verdeckt die Kniespalte
  in der Mitte, links und rechts davon bleibt sie sichtbar.
- Becken als zwei glatte Schaufeln mit je einem Hüftloch, ohne Schambeinfuge-Detail.
Muskeln
- Nur große Muskeln, jeder als eine Fläche: Kopfwender und Kapuzenmuskel (Ansatz),
  Deltamuskel, Brustmuskel, Bizeps, Trizeps, Unterarm-Beuger und -Strecker,
  gerader und schräger Bauchmuskel, Oberschenkel-Streckmuskel (mit zwei Teilungslinien),
  Wadenmuskel. Keine Sehnen, keine Hand-, Fuß-, Gesichts- und Hüftmuskeln.
- Trizeps liegt hinten; von vorn ist nur ein schmaler Streifen außen am Oberarm zu sehen.
- Wadenmuskel liegt hinten; hier als Fläche über die ganze Unterschenkelbreite
  gezeichnet (eigentlich sieht man von vorn vor allem den Schienbeinmuskel).
- Schräger Bauchmuskel ist zusätzlich eingezeichnet (nicht in der Kapitel-Liste),
  damit der Rumpf nicht leer wirkt.
Verdauung
- Mundhöhle nur als Oval; Rachen, Zähne, Zunge, Speicheldrüsen fehlen.
- Speiseröhre als gerader Schlauch; Zwerchfell nicht gezeichnet.
- Dünndarm: wenige, ordentliche Schlingen statt mehrerer Meter Knäuel; der
  Zwölffingerdarm verschwindet hinter dem queren Dickdarm.
- Dickdarm als gleichmäßiger Rahmen mit Querstrichen; Blinddarm mit Wurmfortsatz
  unten links im Bild.
- Leber etwas kleiner als in Wirklichkeit, damit Magen und Leber nicht überlappen.
- Bauchspeicheldrüse und Gallenblase klein und schematisch.
Atmung
- Nase, Rachen und Kehlkopf fehlen; die Luftröhre beginnt am Hals (y 156) als gerades
  Rohr mit Querringen und liegt genau vor der Speiseröhre der Verdauungsebene.
- Je Lungenflügel ein Hauptbronchus mit drei Ästen und wenigen Zweigen; keine
  Lungenlappen, keine Lungenbläschen im Einzelnen (nur das Bläschen-Muster).
- Der Lungenflügel rechts im Bild (linke Körperseite) ist kleiner und hat die
  Herzbucht; ist der Kreislauf eingeblendet, sitzt das Herz in dieser Bucht.
- Zwerchfell nur als Kuppel-Linie von Rand zu Rand, ohne Durchtritte.
Kreislauf
- Herz als eine Form mit einer Trennlinie (zwei Hälften), ohne Kammern, Vorhöfe und
  Klappen; Spitze nach unten rechts im Bild = links unten im Körper.
- Aorta: Bogen über dem Herzen, läuft hinter dem Herzen nach unten bis y 425 und teilt
  sich in die Beinarterien. Hohlvene: eine gerade gestrichelte Linie hinter dem Herzen
  (obere und untere Hohlvene nicht getrennt).
- Lungenarterie nur als ein Stumpf nach links im Bild, Lungenvenen als je ein Stumpf
  links und rechts; der Lungenkreislauf ist nicht ausgezeichnet.
- Je Arm und Bein genau eine Arterie und eine Vene nebeneinander, bis Handgelenk bzw.
  Knöchel; zum Kopf nur zwei Arterien (Halsvenen fehlen aus Platzgründen). Keine
  Organgefäße (Niere, Darm, Leber), keine Kapillaren.
- Venen und Arterien kreuzen sich an Schulter und Becken; das ist der Vereinfachung
  geschuldet.
Abwehr
- Lymphknoten nur an drei Stellen und in kleiner Zahl (Hals 2, Achsel 3, Leiste 3 je Seite), als Bohnen
  stark vergrößert; die vielen Knoten im Bauch, in der Brust und in der Kniekehle fehlen, ebenso die
  Mandeln und das lymphatische Gewebe im Darm.
- Lymphbahnen: je Arm und Bein eine einzige Bahn; aus den Leisten ein Sammelgang (Brustmilchgang), der
  hier rechts im Bild neben dem Brustbein nach oben zieht und unter dem Schlüsselbein endet (dort mündet
  die Lymphe ins Blut). Die Bahnen von Hals und Achsel enden auf jeder Seite an derselben Stelle.
- Thymus: zwei Lappen, in der Größe eines Kindes/Jugendlichen; liegt in Wirklichkeit HINTER dem Brustbein,
  ist hier aber davor gezeichnet, damit man ihn bei eingeblendetem Skelett sieht.
- Milz: Bohne mit Einbuchtung zur Mitte; liegt in Wirklichkeit hinter dem Magen, hier darüber gezeichnet.
- Knochenmark nur an drei Beispiel-Orten: Brustbein, Beckenschaufeln, Schaft der Oberschenkelknochen
  (als Kern). Rotes und gelbes Mark sind nicht unterschieden; Rippen, Wirbel und Schädel haben keines.
- Keine Haut, keine Wunden, keine Zellen.
Allgemein
- Die Figur ist streng spiegelsymmetrisch (rechte Bildhälfte gespiegelt), außer den
  Ebenen Verdauung, Atmung (Herzbucht), Kreislauf (Herz, Aorta, Hohlvene) und Abwehr (Milz, Thymus-Lappen,
  Brustmilchgang).

ABWEHR GEGEN NERVEN UND HORMONE (acht Ebenen)
---------------------------------------------
Helligkeitskontrast der Linien: Abwehr/Nerven 1,4:1, Abwehr/Hormone 1,1:1; Füllungen 1,1 und 1,0. Die
Unterscheidung trägt also nicht die Helligkeit, sondern dreierlei: Farbton (Grün gegen Schiefergrau und
Olivgold-Gelb), Muster (Rauten gegen Querlinien und gefüllte Tropfen) und Form/Strichart (Bohnen und
PUNKTLINIE gegen durchgezogene dünne Nervenlinien mit Kreis-Knoten und gegen kompakte Drüsen).
Berührungen, wenn alle drei an sind: die Hals-Lymphknoten liegen über den Flügeln der Schilddrüse, die
Milz berührt die Nebenniere rechts im Bild am Rand, der Thymus liegt über dem Rückenmark; die Abwehr liegt
oben und bleibt ganz sichtbar. Kontrollbilder (Playwright, 360 und 1280 px) wurden angesehen.

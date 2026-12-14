# Recherche freie Bilder: Immunsystem (Klasse 9-10)

Stand: 2026-12-12. Es wurde kein Bild ins Repo geladen. Zur Prüfung lagen Testdateien in `/tmp/claude-0/s/241374958095/scratchpad/bildtest/` (alle Kandidaten mit Read angesehen, außer wo "nicht angesehen" steht).

## Wie die Lizenz geprüft wurde

| Quelle | Was auf der Einzelseite stand | SPDX in der Tabelle |
|---|---|---|
| Servier Medical Art (SMART) | Jede `smart_image`-Seite: "Servier Medical Art is licensed under CC BY 4.0". Namensnennung ist Pflicht (Hinweis auf Servier Medical Art, https://smart.servier.com, und die Lizenz). | CC-BY-4.0 |
| NIAID BioArt | Jede `/bioart/NNN`-Seite: "Licensing: Public Domain", Creator und Credit "Courtesy of NIAID". Kein Namenszwang, aber Nennung ist guter Stil. | LicenseRef-PD |
| CDC PHIL | Seite nennt: "Permission is not required for public domain images ... Redistribution must credit CDC and, where known, the individual photographer". Kein Drittrechte-Vermerk bei den gelisteten Bildern. | LicenseRef-PD |
| Wellcome Collection | Werkseite: "Attribution 4.0 International (CC BY 4.0)", Credit-Zeile mit Urheber. Namensnennung ist Pflicht. | CC-BY-4.0 |

Direkte Bilddatei: Servier = PNG unter `/wp-content/uploads/...` (nur kleine PNGs, meist 200-1300 px). BioArt = `/api/bioarts/<ID>/files/<Datei-ID>` (PNG mit Transparenz; manche Seiten haben mehrere Farbvarianten, hier ist die zuerst gelistete Datei genommen). Wellcome = IIIF-Link `https://iiif.wellcomecollection.org/image/<Bxxxx>/full/full/0/default.jpg` (Originalgröße; `/full/1200,/` für 1200 px Breite).

Nicht geprüft oder nicht erreichbar: **Wikimedia Commons** (HTTP 429 beim ersten Aufruf, nicht wiederholt, übersprungen; damit fehlen LadyofHats und Commons-Dateien), **Klexikon** (nur Startseite erreichbar, Bilder dort stammen meist von Commons, nicht einzeln geprüft), **Bioicons** (Seite lädt per JavaScript, nicht einzeln geprüft). Die Servier-Suche gab HTTP 403, deshalb wurde über Kategorieseiten gesucht (Immunologie, Infektiologie, Lymphsystem, Dermatologie, Gewebe, Atemwege, Drüsen, Knochen, med. Geräte).

---

## Tabelle der Kandidaten

Kurzformen: SV = Servier Medical Art (https://smart.servier.com/smart_image/SLUG/), BA = NIAID BioArt (https://bioart.niaid.nih.gov/bioart/ID), WC = Wellcome Collection (https://wellcomecollection.org/works/WERK-ID). In der Spalte "Direktlink Bilddatei" steht der volle Link.

### (a) Bakterium und Virus, Größenvergleich

| Motiv / Seite | Datei / Titel | Direktlink Dateiseite | Direktlink Bilddatei | Lizenz | Urheber | Auflösung | Warum didaktisch passend | Hinweise |
|---|---|---|---|---|---|---|---|---|
| (a) Bakterium Schema, Stäbchen, SV | Bacterium (bacterie_f) | https://smart.servier.com/smart_image/bacterium/ | https://smart.servier.com/wp-content/uploads/2016/10/bacterie_f.png | CC-BY-4.0 | Servier Medical Art (Servier) | 900x946 | Stäbchenbakterium mit Geißel und Pili, klar und bunt; Gegenstück zum Virus-Schema aus derselben Serie (gleicher Stil) | Kein Text im Bild. Variante mit Zell-Querschnitt (Zellwand, Plasmid): https://smart.servier.com/smart_image/smart-bacterium-cell/ , Datei https://smart.servier.com/wp-content/uploads/2016/10/bacterie_o.png , 899x946 |
| (a) Virus Schema, SV | Influenza virus (influenza_o) | https://smart.servier.com/smart_image/influenza-virus-ov/ | https://smart.servier.com/wp-content/uploads/2016/10/influenza_o.png | CC-BY-4.0 | Servier Medical Art (Servier) | 759x759 | Schnitt durch ein Grippevirus (Hülle, Spikes, RNA-Stränge); passt zum Bakterium-Schema im gleichen Stil | Kein Text. Ohne Schnitt: https://smart.servier.com/smart_image/influenza-virus/ , 760x759 |
| (a) Virus Schema, SV | Sars-cov-2 | https://smart.servier.com/smart_image/sars-cov-2/ | https://smart.servier.com/wp-content/uploads/2022/06/sars-cov-2-a.png | CC-BY-4.0 | Servier Medical Art (Servier) | 648x648 | Bekanntes Virus, Spike-Proteine gut sichtbar | Kein Text |
| (a) Virus Schema, SV | Bacteriophage | https://smart.servier.com/smart_image/bacteriophage/ | https://smart.servier.com/wp-content/uploads/2016/10/bacteriophage_f.png | CC-BY-4.0 | Servier Medical Art (Servier) | 636x1044 | Virus, das Bakterien befällt: zeigt, dass Viren viel kleiner als Bakterien sind | Kein Text |
| (a) Bakterium, BioArt | Bacillus Bacteria (BIOART-000041) | https://bioart.niaid.nih.gov/bioart/41 | https://bioart.niaid.nih.gov/api/bioarts/41/files/627659 | LicenseRef-PD | Ryan Kissinger, NIAID | 1682x1384 | Mehrere Stäbchen, durchscheinend, schlichter Stil | Sehr blass (hellblau) auf Weiß, evtl. Kontrast erhöhen |
| (a) Bakterium, BioArt | Gram Negative Bacteria (BIOART-000179) | https://bioart.niaid.nih.gov/bioart/179 | https://bioart.niaid.nih.gov/api/bioarts/179/files/630245 | LicenseRef-PD | Ryan Kissinger, NIAID | 1903x1126 | Einzelnes Stäbchen mit Hülle und Erbgut-Knäuel; passt gut zu "Zellwand" | Kein Text |
| (a) Virus, BioArt | SARS-CoV-2 (BIOART-000465) | https://bioart.niaid.nih.gov/bioart/465 | https://bioart.niaid.nih.gov/api/bioarts/465/files/635011 | LicenseRef-PD | Ryan Kissinger, NIAID | 1613x1483 | Aufgeschnittenes Virus mit Nukleokapsid, hohe Auflösung | Kein Text |
| (a) Virus, BioArt | H5N1 (BIOART-000187) | https://bioart.niaid.nih.gov/bioart/187 | https://bioart.niaid.nih.gov/api/bioarts/187/files/650534 | LicenseRef-PD | Ryan Kissinger, NIAID | 2084x2084 | Grippevirus-Modell, rot/grau | Kein Text |
| (a) Bakterien-Mikrofoto REM (mit Maßstab) | CDC PHIL 7820, MRSA-Haufen, REM 4780x | https://phil.cdc.gov/Details.aspx?pid=7820 | https://wwwn.cdc.gov/phil///PHIL_Images/7820/7820_lores.jpg (hohe Auflösung auf der Seite: 5,5 MB) | LicenseRef-PD | CDC / Janice Haney Carr; Jeff Hageman | 700x475 (lores) | Kokken (Staphylokokken) als Mikrofoto; Maßstabsbalken "5 µm" im Bild eingebrannt: gut für µm-Vergleich | Instrumenten-Text unten (Acc.V, Magn, 5 µm). Schwarzweiß. Farbige Fassung: PHIL 10045 (nicht geprüft) |
| (a) Bakterien-Mikrofoto REM farbig | CDC PHIL 18137, Staphylococcus aureus (NIAID) | https://phil.cdc.gov/Details.aspx?pid=18137 | https://wwwn.cdc.gov/phil///PHIL_Images/18137/18137_lores.jpg (hi-res 9,1 MB auf der Seite) | LicenseRef-PD | NIAID | 700x750 (lores) | Gelbe Kokken in blauer Matrix: Kokken-Form sofort erkennbar | Wirkt etwas "wuchernd" (Biofilm), nicht eklig; kein Text. Nennung: NIAID/CDC |
| (a) Bakterium TEM | Electron micrograph of Escherichia coli close-up (WC) | https://wellcomecollection.org/works/fkc8pbh2 | https://iiif.wellcomecollection.org/image/B0004799/full/full/0/default.jpg | CC-BY-4.0 | David Gregory & Debbie Marshall | 3010x4054 | Stäbchen mit Geißeln und Pili; blau eingefärbt; zeigt Aufbau in echt | Kein Text |
| (a) Bakterium REM mit Skala | SEM of E.coli (WC) | https://wellcomecollection.org/works/mp4spdb8 | https://iiif.wellcomecollection.org/image/B0000597/full/full/0/default.jpg | CC-BY-4.0 | David Gregory & Debbie Marshall | 1692x1246 | Viele E.-coli-Stäbchen, Balken "10.0U" (10 µm) unten im Bild: Größenvergleich | Instrumentenleiste unten im Bild; Beschriftung nicht ganz sauber ("10.0U") |
| (a) Bakterium REM einzeln | Salmonella enterica (WC) | https://wellcomecollection.org/works/t89stym3 | https://iiif.wellcomecollection.org/image/B0006994/full/full/0/default.jpg | CC-BY-4.0 | Mark Jepson | 4309x3394 | Zwei einzelne Stäbchen mit Geißel auf Membranfilter; ruhig | Schwarzweiß |
| (a) Kokken REM | Streptococci on tongue, SEM (WC) | https://wellcomecollection.org/works/efxx7cn2 | https://iiif.wellcomecollection.org/image/B0004801/full/full/0/default.jpg | CC-BY-4.0 | David Gregory & Debbie Marshall | 4054x2951 | Kokken-Ketten (Streptokokken) deutlich; rot eingefärbt | Hintergrund ist Zungenoberfläche; nicht eklig |
| (a) Phage TEM | Bacteriophage T4 (WC) | https://wellcomecollection.org/works/d6f35xtv | https://iiif.wellcomecollection.org/image/B0004412/full/full/0/default.jpg | CC-BY-4.0 | David Gregory & Debbie Marshall | 4394x3322 | Zwei Phagen mit Schwanz: Virus-Mikrofoto | Gefärbt, Phagen sind klein im Bild |
| (a) Virus Modell | Rhinovirus (WC) | https://wellcomecollection.org/works/u8uuvwkd | https://iiif.wellcomecollection.org/image/B0010277/full/full/0/default.jpg | CC-BY-4.0 | David S. Goodsell, RCSB Protein Data Bank | 3844x3984 | Molekülmodell Schnupfenvirus (Kapsid) | Computermodell, kein Mikrofoto |
| (a) Virus TEM | CDC PHIL 10072, Influenza-Viren (eingefärbt) | https://phil.cdc.gov/Details.aspx?pid=10072 | https://wwwn.cdc.gov/phil///PHIL_Images/10072/10072_lores.jpg (hi-res 57 MB) | LicenseRef-PD | CDC / Dr. F. A. Murphy | 700x690 (lores) | Echte EM-Aufnahme von Grippeviren, Spikes sichtbar; passt neben das E.-coli-Foto für nm-Vergleich | Maßstab im Bild fehlt, muss in der App ergänzt werden |

### (b) Antibiotikum / Zellwand

| Motiv / Seite | Datei / Titel | Dateiseite | Bilddatei | Lizenz | Urheber | Auflösung | Warum passend | Hinweise |
|---|---|---|---|---|---|---|---|---|
| (b) Antibiogramm | Microbiology - Antibiogram (SV) | https://smart.servier.com/smart_image/antibiogram/ | https://smart.servier.com/wp-content/uploads/2016/10/antibiogramme.png | CC-BY-4.0 | Servier Medical Art (Servier) | 561x561 | Petrischale mit Antibiotika-Plättchen und Hemmhöfen: zeigt Wirkung sichtbar | Kein Text |
| (b) Zellwand-Schema | Bacterium mit Querschnitt (SV) | https://smart.servier.com/smart_image/smart-bacterium-cell/ | https://smart.servier.com/wp-content/uploads/2016/10/bacterie_o.png | CC-BY-4.0 | Servier Medical Art (Servier) | 899x946 | Zeigt Hülle/Zellwand und Zellinneres im Schnitt: Angriffspunkt des Antibiotikums erklärbar | Kein Text; keine Wirkung "Antibiotikum zerstört Zellwand" gezeigt (siehe Lücken) |
| (b) Zellwand/Gram-Schichten | Gram Negative Bacteria (BA 179) | https://bioart.niaid.nih.gov/bioart/179 | https://bioart.niaid.nih.gov/api/bioarts/179/files/630245 | LicenseRef-PD | Ryan Kissinger, NIAID | 1903x1126 | Doppelte Hülle gut sichtbar | Keine Beschriftung der Schichten |
| (b) Penicillium-Schimmelpilz | Penicillium mould, spore production, SEM (WC) | https://wellcomecollection.org/works/urujvbsw | https://iiif.wellcomecollection.org/image/B0004595/full/full/0/default.jpg | CC-BY-4.0 | David Gregory & Debbie Marshall | 4054x2996 | Der Pilz, aus dem Penicillin stammt; grün, schön, nicht eklig | Zu (i): ersetzt das Fleming-Foto (siehe Lücken) |

### (c) Haut und Atemwegsschleimhaut

| Motiv / Seite | Datei / Titel | Dateiseite | Bilddatei | Lizenz | Urheber | Auflösung | Warum passend | Hinweise |
|---|---|---|---|---|---|---|---|---|
| (c) Haut-Schichtschema | Skin (SV) | https://smart.servier.com/smart_image/skin/ | https://smart.servier.com/wp-content/uploads/2016/10/peau.png | CC-BY-4.0 | Servier Medical Art (Servier) | 1282x1248 | Blockschema Haut mit Oberhaut, Lederhaut, Haar, Drüsen | Kein Text; etwas detailreich |
| (c) Haut-Schichtschema | Integumentary system (SV) | https://smart.servier.com/smart_image/integumentary-system-2/ | https://smart.servier.com/wp-content/uploads/2022/06/Integumentary-system-1.png | CC-BY-4.0 | Servier Medical Art (Servier) | 603x370 | Einfacher Hautquerschnitt mit Haaren, gut für Barriere | Kein Text |
| (c) Haut-Schichtschema | Skin Cross-Section (BA 677) | https://bioart.niaid.nih.gov/bioart/677 | https://bioart.niaid.nih.gov/api/bioarts/677/files/768488 | LicenseRef-PD | NIAID Visual & Medical Arts (Urheber auf der Seite leer) | 2084x2084 | Haut mit Haarfollikel, Schweißdrüse, Fettschicht | Bild ist ein Ausschnitt ohne klare Schichtgrenzen; Urheberfeld leer, bei Nennung "NIAID" |
| (c) Oberhaut Detail | Epidermis (SV) | https://smart.servier.com/smart_image/epidermis/ | https://smart.servier.com/wp-content/uploads/2016/10/Epiderme.png | CC-BY-4.0 | Servier Medical Art (Servier) | 714x1079 | Zellschichten der Oberhaut, Hornschicht oben | Kein Text |
| (c) Flimmerepithel Schema | Pseudostratified columnar epithelium (SV) | https://smart.servier.com/smart_image/pseudostratified-columnar-epithelium/ | https://smart.servier.com/wp-content/uploads/2016/10/Epi_ciliepseudostratii_02.png | CC-BY-4.0 | Servier Medical Art (Servier) | 318x517 | Mehrreihiges Flimmerepithel mit feinen Wimpern oben (Atemwege) | Klein; Wimpern nur fein gezeichnet; Seitentitel nennt "Cilia" nicht |
| (c) Flimmerepithel Mikrofoto REM | Inner surface of trachea (WC) | https://wellcomecollection.org/works/tvhjavq6 | https://iiif.wellcomecollection.org/image/B0001112/full/full/0/default.jpg | CC-BY-4.0 | Prof Giorgio Gabella | 3620x2914 | Echte Wimpern der Luftröhre (REM), sehr anschaulich | Schwarzweiß, kein Text |
| (c) Becherzellen Schema | Goblet cells in simple columnar epithelium (SV) | https://smart.servier.com/smart_image/smart-epithelium-overview/ | https://smart.servier.com/wp-content/uploads/2016/10/Epi_cylindrique_goblet_03.png | CC-BY-4.0 | Servier Medical Art (Servier) | 208x258 | Schleim bildende Zellen | Sehr klein, nur Notlösung (Darmepithel, nicht Atemweg) |
| (c) Haut-Immunzelle | Langerhans Cell (BA 284) | https://bioart.niaid.nih.gov/bioart/284 | https://bioart.niaid.nih.gov/api/bioarts/284/files/631505 | LicenseRef-PD | Ryan Kissinger, NIAID | 1452x1885 | Immunzelle der Haut (Wächter) | Kein Text |

### (d) Fresszelle / Phagozytose

| Motiv / Seite | Datei / Titel | Dateiseite | Bilddatei | Lizenz | Urheber | Auflösung | Warum passend | Hinweise |
|---|---|---|---|---|---|---|---|---|
| (d) Makrophage nimmt auf | Macrophage "phagocytizing" (BA 308) | https://bioart.niaid.nih.gov/bioart/308 | https://bioart.niaid.nih.gov/api/bioarts/308/files/631699 | LicenseRef-PD | Ryan Kissinger, NIAID | 1858x1929 | Makrophage mit Scheinfüßchen (Pseudopodien) und Vesikeln; Seite sagt "Macrophage cell phagocytizing" | Im Bild ist kein aufgenommenes Teilchen zu sehen, nur die Zelle; wirkt ruhig, nicht eklig |
| (d) Makrophage Varianten | BA 309 / 310 / 313 | https://bioart.niaid.nih.gov/bioart/309 (310, 313 analog) | https://bioart.niaid.nih.gov/api/bioarts/309/files/631704 ; .../310/files/631709 ; .../313/files/631724 | LicenseRef-PD | Ryan Kissinger, NIAID | 1861x1373 ; 1997x1514 ; 1956x1736 | Gleiche Zelle in anderen Stilen (313 = Aquarell, rosa-violett, mit gelapptem Kern) | Kein Text |
| (d) Neutrophiler (Fresszelle) | Neutrophil (BA 377) | https://bioart.niaid.nih.gov/bioart/377 | https://bioart.niaid.nih.gov/api/bioarts/377/files/632731 | LicenseRef-PD | Ryan Kissinger, NIAID | 1392x1306 | Gelappter Kern, typische Fresszelle | Kein Text |
| (d) Phagozytose Zeitreihe (Mikrofoto) | Phagocytosis (WC) | https://wellcomecollection.org/works/m73t6zbz | https://iiif.wellcomecollection.org/image/B0005786/full/full/0/default.jpg | CC-BY-4.0 | Robert Insall | 3543x3123 | 9 Bilder einer Zelle, die Partikel aufnimmt (Zeitreihe) | Zelle ist ein Einzeller (Amöbe), keine Makrophage; vor Verwendung nachlesen. Rot-schwarz |
| (d) Phagozytose TEM | TEM cell being ingested by phagocytosis (WC) | https://wellcomecollection.org/works/a937nm7f | https://iiif.wellcomecollection.org/image/B0005491/full/full/0/default.jpg | CC-BY-4.0 | Dr Jeremy Skepper | 1703x1539 | Echte Aufnahme einer Zelle, die aufgenommen wird | Schwarzweiß, schwer lesbar für Klasse 9-10 |
| (d) Monozyt/Vorstufe | Monocyte (SV) | https://smart.servier.com/smart_image/monocyte-green-pink-cell-ov/ | https://smart.servier.com/wp-content/uploads/2016/10/monocyte10.png | CC-BY-4.0 | Servier Medical Art (Servier) | 436x437 | Weiße Blutzelle, die zur Makrophage wird | Klein; viele farbige Varianten in der Serie |

### (e) Antikörper, B-Zelle, Plasmazelle, T-Zelle, Gedächtniszelle

| Motiv / Seite | Datei / Titel | Dateiseite | Bilddatei | Lizenz | Urheber | Auflösung | Warum passend | Hinweise |
|---|---|---|---|---|---|---|---|---|
| (e) Antikörper Y-Form | Antibody (BA 17) | https://bioart.niaid.nih.gov/bioart/17 | https://bioart.niaid.nih.gov/api/bioarts/17/files/626829 | LicenseRef-PD | Ryan Kissinger, NIAID | 1309x1282 | Klare blaue Y-Form, ideal für Schlüssel-Schloss | Kein Text |
| (e) Antikörper Y-Form | IgG (BA 250) | https://bioart.niaid.nih.gov/bioart/250 | https://bioart.niaid.nih.gov/api/bioarts/250/files/631134 | LicenseRef-PD | Ryan Kissinger, NIAID | 1192x1609 | Weiße Y-Form mit Umriss, gut einfärbbar | Weiß auf transparent; Umriss dunkel |
| (e) Antikörper mit Antigen-Bindestelle | IGE (BA 249) | https://bioart.niaid.nih.gov/bioart/249 | https://bioart.niaid.nih.gov/api/bioarts/249/files/631129 | LicenseRef-PD | Ryan Kissinger, NIAID | 1326x1557 | Grünes Y mit Bindestellen und Stiel (Fc-Teil), passt zu Allergie (IgE) | Kein Text |
| (e) Antikörper + Antigen | Antibody + Antigen (SV) | https://smart.servier.com/smart_image/antibody/ und https://smart.servier.com/smart_image/antigen/ | https://smart.servier.com/wp-content/uploads/2016/10/ac1.png ; https://smart.servier.com/wp-content/uploads/2016/10/ag1.png | CC-BY-4.0 | Servier Medical Art (Servier) | 92x102 ; 72x36 | Antikörper (Y) und Antigen (Dreieck) als einfache Bausteine | Sehr klein (unter 100 px), nur als Vorlage brauchbar. Viele Farbvarianten in der Serie |
| (e) Antikörper Modell | Antibody (WC) | https://wellcomecollection.org/works/rcjb7hvk | https://iiif.wellcomecollection.org/image/B0010270/full/full/0/default.jpg | CC-BY-4.0 | David S. Goodsell, RCSB Protein Data Bank | 6000x4809 | Molekülmodell zeigt echte Y-Form | Für Klasse 9-10 evtl. zu detailreich |
| (e) B-Zelle | BCell (BA 50) | https://bioart.niaid.nih.gov/bioart/50 | https://bioart.niaid.nih.gov/api/bioarts/50/files/627908 | LicenseRef-PD | Ryan Kissinger, NIAID | 1364x1372 | Runde Zelle mit Rezeptoren, orange | Auf der Seite mehrere Farbvarianten (beige, blau, grün ...); hier die zuletzt gelistete Datei |
| (e) Plasmazelle | Plasma B Cell (BA 409) | https://bioart.niaid.nih.gov/bioart/409 | https://bioart.niaid.nih.gov/api/bioarts/409/files/640981 | LicenseRef-PD | Ryan Kissinger, NIAID | 2084x2084 | Antikörper-Fabrik, Zelle mit viel ER | Zelle füllt nur Teil der Fläche (viel Rand) |
| (e) T-Zelle | T Cell (BA 508) | https://bioart.niaid.nih.gov/bioart/508 | https://bioart.niaid.nih.gov/api/bioarts/508/files/636258 | LicenseRef-PD | Ryan Kissinger, NIAID | 862x834 | Passt im Stil zu B-Zelle (blau statt orange) | Mehrere Farbvarianten auf der Seite |
| (e) Lymphozyt Schema | Lymphocyte (SV) | https://smart.servier.com/smart_image/lymphocyte-overview/ | https://smart.servier.com/wp-content/uploads/2016/10/Lymphocyte4.png | CC-BY-4.0 | Servier Medical Art (Servier) | 400x390 | Allgemeiner Lymphozyt (Kern groß) | Klein; unterscheidet B/T nicht |
| (e) NK-Zelle | Natural Killer Cell (BA 376) | https://bioart.niaid.nih.gov/bioart/376 | https://bioart.niaid.nih.gov/api/bioarts/376/files/632686 | LicenseRef-PD | Ryan Kissinger, NIAID | 1305x1047 | Zusatz: Abwehrzelle gegen infizierte Zellen | Kein Text |
| (e) Dendritische Zelle + T-Zelle (Mikrofoto) | Dendritic cell interacting with a T cell (WC) | https://wellcomecollection.org/works/trv9ug7c | https://iiif.wellcomecollection.org/image/B0004708/full/full/0/default.jpg | CC-BY-4.0 | Peter Lane and Fiona McConnell | 764x564 | Fluoreszenzbild zweier Immunzellen | Niedrige Auflösung, abstrakt; nur Notlösung |

Gedächtniszelle: nichts Eigenes gefunden (siehe Lücken).

### (f) Organe

| Motiv / Seite | Datei / Titel | Dateiseite | Bilddatei | Lizenz | Urheber | Auflösung | Warum passend | Hinweise |
|---|---|---|---|---|---|---|---|---|
| (f) Lymphknoten Schnitt | Lymph node (SV, Ganglion_lympha_2) | https://smart.servier.com/smart_image/smart-lymph-node/ | https://smart.servier.com/wp-content/uploads/2016/10/Ganglion_lympha_2.png | CC-BY-4.0 | Servier Medical Art (Servier) | 573x470 | Lymphknoten im Schnitt mit zu- und abführenden Gefäßen | Kein Text |
| (f) Lymphknoten außen | Lymph node (SV, Ganglion_lympha_1) | https://smart.servier.com/smart_image/lymph-node/ | https://smart.servier.com/wp-content/uploads/2016/10/Ganglion_lympha_1.png | CC-BY-4.0 | Servier Medical Art (Servier) | 539x365 | Einfache Außenansicht | Kein Text |
| (f) Lymphsystem Überblick | Lymphatic circulation (SV) | https://smart.servier.com/smart_image/lymphatic-circulation-overview/ | https://smart.servier.com/wp-content/uploads/2016/10/Systeme_lymphatique_circu-1.png | CC-BY-4.0 | Servier Medical Art (Servier) | 1032x1932 | Schema des Lymphkreislaufs mit Herz und Lymphknoten | Kein Text, enthält kein Mensch-Foto; Schema wirkt technisch |
| (f) Milz | Spleen (SV) | https://smart.servier.com/smart_image/spleen-ov/ | https://smart.servier.com/wp-content/uploads/2016/10/rate_01.png | CC-BY-4.0 | Servier Medical Art (Servier) | 489x629 | Milz als Einzelorgan, schlicht | Kein Innenaufbau |
| (f) Milz | Human Spleen (BA 243) | https://bioart.niaid.nih.gov/bioart/243 | https://bioart.niaid.nih.gov/api/bioarts/243/files/631084 | LicenseRef-PD | Ryan Kissinger, NIAID | 943x888 | Milz mit Blutgefäßen | Beschreibung auf der Seite lautet fälschlich "Human liver", das Bild zeigt aber eine Milz (so gesehen) |
| (f) Thymus | Thymus (SV) | https://smart.servier.com/smart_image/thymus/ | https://smart.servier.com/wp-content/uploads/2016/10/thymus.png | CC-BY-4.0 | Servier Medical Art (Servier) | 193x295 | Einziger gefundener Thymus; zweilappig | Sehr klein, nur mit Vektor/Neuzeichnung nutzbar |
| (f) Knochenmark | Bone Marrow (BA 56) | https://bioart.niaid.nih.gov/bioart/56 | https://bioart.niaid.nih.gov/api/bioarts/56/files/628003 | LicenseRef-PD | Ryan Kissinger, NIAID | 1247x2180 | Knochen im Längsschnitt mit Mark | Kein Text, Markbereich nicht beschriftet |

### (g) Impfung

| Motiv / Seite | Datei / Titel | Dateiseite | Bilddatei | Lizenz | Urheber | Auflösung | Warum passend | Hinweise |
|---|---|---|---|---|---|---|---|---|
| (g) Spritze | Syringe (BA 506) | https://bioart.niaid.nih.gov/bioart/506 | https://bioart.niaid.nih.gov/api/bioarts/506/files/636203 | LicenseRef-PD | Ryan Kissinger, NIAID | 1054x1630 | Spritze mit gelber Flüssigkeit, hochwertig | Kein Text |
| (g) Impfstoff-Fläschchen | Vaccine Vial (BA 534) | https://bioart.niaid.nih.gov/bioart/534 | https://bioart.niaid.nih.gov/api/bioarts/534/files/636803 | LicenseRef-PD | Rose Perry-Gottschalk, NIAID | 998x1788 | Fläschchen für Impfstoff | Kein Etikett/Text |
| (g) Spritze (Alternative) | Syringe (SV) | https://smart.servier.com/smart_image/smart-syringe/ | https://smart.servier.com/wp-content/uploads/2016/10/Seringue2.png | CC-BY-4.0 | Servier Medical Art (Servier) | 686x109 | Waagrechte Spritze, passt in Pfeil-Abläufe | Sehr flach (Querformat) |

### (h) Allergie

| Motiv / Seite | Datei / Titel | Dateiseite | Bilddatei | Lizenz | Urheber | Auflösung | Warum passend | Hinweise |
|---|---|---|---|---|---|---|---|---|
| (h) Mastzelle Schema | Mast Cell (BA 335) | https://bioart.niaid.nih.gov/bioart/335 | https://bioart.niaid.nih.gov/api/bioarts/335/files/638119 | LicenseRef-PD | Ryan Kissinger, NIAID | 2084x2084 | Mastzelle mit Granula, rot | Zelle klein auf großer transparenter Fläche (zuschneiden); keine IgE-Antikörper am Rand |
| (h) IgE | IGE (BA 249) | https://bioart.niaid.nih.gov/bioart/249 | https://bioart.niaid.nih.gov/api/bioarts/249/files/631129 | LicenseRef-PD | Ryan Kissinger, NIAID | 1326x1557 | Seitenbeschreibung nennt Allergie ausdrücklich | Zusammen mit Mastzelle selbst kombinierbar |
| (h) Mastzelle Mikrofoto | Mast cell releasing histamine granules (WC) | https://wellcomecollection.org/works/f4ex9apm | https://iiif.wellcomecollection.org/image/B0002677/full/full/0/default.jpg | CC-BY-4.0 | K. Whitley & D. Becker | 2037x2037 | Echte Aufnahme, Zellen setzen Histamin-Körnchen frei | Blaue Mikroskopie, abstrakt; Körnchen sind kleine Punkte |
| (h) Pollen REM | Pollen grains, Agapanthus, SEM (WC) | https://wellcomecollection.org/works/td3h6jpy | https://iiif.wellcomecollection.org/image/B0009872/full/full/0/default.jpg | CC-BY-4.0 | Kevin Mackenzie, University of Aberdeen | 2048x1536 | Viele Pollenkörner mit Netzstruktur, braun | Kein Text; Pflanze ist keine typische Allergie-Pflanze |
| (h) Pollen REM | Blue anemone flower pollen grain, SEM (WC) | https://wellcomecollection.org/works/zxzeufhn | https://iiif.wellcomecollection.org/image/B0009424/full/full/0/default.jpg | CC-BY-4.0 | Kevin Mackenzie, University of Aberdeen | 3000x2250 | Einzelnes Pollenkorn mit Stacheln, türkis; gut sichtbar | Kein Text |

### (i) Penicillin / Fleming

| Motiv / Seite | Datei / Titel | Dateiseite | Bilddatei | Lizenz | Urheber | Auflösung | Warum passend | Hinweise |
|---|---|---|---|---|---|---|---|---|
| (i) Petrischale (neutral) | Petri Dish (BA 404) | https://bioart.niaid.nih.gov/bioart/404 | https://bioart.niaid.nih.gov/api/bioarts/404/files/633268 | LicenseRef-PD | Ryan Kissinger, NIAID | 1811x1197 | Kulturplatte mit hellen Kolonien: als Symbol für Fleming-Versuch | Kein echtes Fleming-Foto, nur eine Schale mit Punkten |
| (i) Petrischale mit Bakterienrasen | Bacterial culture (SV) | https://smart.servier.com/smart_image/bacterial-culture/ | https://smart.servier.com/wp-content/uploads/2016/10/petri_isolement.png | CC-BY-4.0 | Servier Medical Art (Servier) | 561x561 | Rasen mit Ausstrichmuster | Rasen schwach sichtbar (blass); Platte sonst leer |
| (i) Penicillium | Penicillium mould, SEM (WC) | https://wellcomecollection.org/works/urujvbsw | https://iiif.wellcomecollection.org/image/B0004595/full/full/0/default.jpg | CC-BY-4.0 | David Gregory & Debbie Marshall | 4054x2996 | Schimmelpilz, der Penicillin bildet | Ersatz für Fleming-Foto |

### (j) Infektionsweg / Tröpfcheninfektion

| Motiv / Seite | Datei / Titel | Dateiseite | Bilddatei | Lizenz | Urheber | Auflösung | Warum passend | Hinweise |
|---|---|---|---|---|---|---|---|---|
| (j) Husten | Man Coughing (BA 332) | https://bioart.niaid.nih.gov/bioart/332 | https://bioart.niaid.nih.gov/api/bioarts/332/files/631879 | LicenseRef-PD | Ryan Kissinger, NIAID | 4692x5864 | Graue Zeichnung eines hustenden Mannes | Ist eine Illustration, aber eine Person (Ihre Regel "keine Fotos von Menschen": kein Foto, trotzdem prüfen). Keine Tröpfchen im Bild |

---

## Lücken (nichts Passendes gefunden)

- **Antibiotikum-Wirkung auf die Zellwand als Schema** (Zellwand platzt): nichts gefunden. Nur Bakterium-Querschnitte (SV, BA) und das Antibiogramm (SV).
- **Fleming-Petrischale (historisches Foto)**: nicht gefunden. Wellcome hat nur Fotos von Forschern (zeigen Menschen, ausgeschlossen). Commons hätte es, war aber wegen HTTP 429 nicht prüfbar.
- **Tröpfcheninfektion als Schema** (Tröpfchen aus Mund/Nase): nichts gefunden; nur "Man Coughing" ohne Tröpfchen.
- **Hausstaubmilbe**: nichts gefunden (Wellcome-Suche "dust mite" und "house dust" ohne Treffer; BioArt hat nur Zecken, Mücken, Flöhe).
- **Gedächtniszelle** als eigenes Schema: nichts gefunden.
- **Impfstoffarten** (lebend, tot, mRNA) als Schema: nichts gefunden; nur Spritze und Fläschchen.
- **Phagozytose mit sichtbar aufgenommenem Bakterium** (Schema oder REM einer Makrophage): kein klares Bild. BA 308 zeigt nur die Zelle; WC hat eine Amöbe (Zeitreihe) und ein TEM.
- **Thymus in guter Größe**: nur Servier mit 193x295 px.
- **Mensch-freie Tröpfchen-/Niesbilder** und **Lymphknoten als Mikrofoto**: nicht gefunden (Wellcome-Treffer zeigen Zeichnungen mit Menschen).
- **Mastzelle mit IgE** (gebundene Antikörper): kein fertiges Bild, nur getrennte Teile (BA 335 und BA 249).
- **CDC-Mikrofotos Rhinovirus**: nicht gefunden. Es gibt dort Grippeviren (PHIL 10072, 280, 8430).
- **Commons, LadyofHats, Klexikon, Bioicons**: nicht ausgewertet (siehe oben).

## Zusammenfassung

1. Beste Quellen: NIAID BioArt (gemeinfrei, hohe Auflösung, einheitlicher Stil) und Servier (CC BY 4.0, aber nur kleine PNGs).
2. BioArt deckt ab: Makrophage, Antikörper (Y), B-, Plasma-, T-, Mast-Zelle, Bakterien, Viren, Milz, Knochenmark, Spritze.
3. Servier deckt ab: Bakterium-Paar mit Virus, Lymphknoten, Thymus, Haut, Flimmerepithel, Antibiogramm.
4. Mikrofotos: CDC (REM Kokken mit 5-µm-Balken, TEM Grippe) und Wellcome (E. coli TEM/REM, Trachea-Wimpern, Pollen, Mastzelle).
5. Größenvergleich-Paar: Servier-Bakterium + Servier-Grippevirus; Foto: PHIL 7820 + PHIL 10072.
6. Pflicht zur Nennung: Servier und Wellcome (CC BY 4.0). BioArt und CDC: Nennung empfohlen.
7. Lücken: Antibiotika-Schema, Fleming, Tröpfchen, Hausstaubmilbe, Gedächtniszelle, Impfstoffarten.
8. Commons gab HTTP 429 und wurde übersprungen; deshalb fehlen LadyofHats und Fleming.
9. Vorsicht: BA 332 zeigt eine Person (Zeichnung); BA 243 hat eine falsche Beschreibung ("liver").
10. Servier-Bilder sind klein (oft unter 1000 px); für Vollbild besser BioArt oder Wellcome.

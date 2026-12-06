# Leonie30

**LEVEL 30** – ein kleines 8-Bit-Abenteuer zu Leons 30. Geburtstag. Leon läuft als Pixel-Figur durch Stationen eurer gemeinsamen Zeit.

## Starten

`index.html` im Browser öffnen, oder im Ordner einen kleinen Server starten:

```bash
python -m http.server 8430
```

Dann <http://localhost:8430> aufrufen.

## Steuerung

Pfeiltasten: laufen · SHIFT: rennen · ENTER: sprechen und benutzen · TAB: Erinnerungen · M: Ton an/aus.
Auf Handy und Tablet erscheinen Touch-Tasten.

## Die Level

1. **Grundschule Radenberg (2007):** Klassenzimmer und Schulhof.
2. **Gymnasium Wülfrath (2011):** Streitschlichter-Dienst im Klassenzimmer (Münz Münz, Tischrennen),
   Flucht vor zehn Lehrern durch die 2. Etage, das Treppenhaus (drei Ebenen übereinander, mit Zwischenpodesten),
   die 1. Etage und die Aula, dann der Schulhof (Kniewippen im Kreis, „Ich schmeiß eine Runde!“ mit den
   Streichhölzern aus Chemie, Rundlauf, Wurf aufs Turnhallendach, Strafe bei Herrn Rosenbleck, Hermann, Kavita).
3. **Universität Duisburg-Essen (2014–2022):** Die vier Phasen gehen ineinander über, die Figuren werden älter.
   - *Bachelor:* Mechanik-Vorlesung im MD 163 („Wer wird Hebelionär?“, Jonah schläft, die spannendste
     Vorlesung aller Zeiten im Zeitraffer, der Riss im Türrahmen), Chemiepraktikum (Titration, Flammenfärbung,
     Destillation), Campus an den Keksdosen (Papierflieger-Wettbewerb, Beerpong 2 gegen 2), die Mensa hat zu,
     also Baguette (Leon belegt vier Baguettes mit viel zu viel Remoulade), dann die GET-1-Klausur.
   - *Master:* leerer Hörsaal, Zoom hinaus zu Leon zu Hause am Laptop, Absolventenfeier mit Kavita und Lisa.
   - *PhD:* Reaktorhalle mit Flammensprühpyrolyse (Prof. Wiggers) und Lichtbogenreaktor (Prof. Kruis),
     dann bildet der dritte Reaktor eine Singularität.
   - *Das Unbekannte:* der Abschlussdialog aus dem Off und die Urkunde.

Es gibt insgesamt drei Level.

## Was du anpassen kannst

- **Alle Texte und Dialoge:** `js/texte.js`
  - Level 1: `TEXT`. Das Gespräch im Klassenzimmer (`TEXT.jonah`) und das im Gebüsch (`TEXT.jonahYard`)
    sind nach Jonahs Vorgabe formuliert. Jonah wartet im Gebüsch, bis Leon alles andere auf dem Schulhof erlebt hat.
  - Level 2: `TEXT2`. Das Gespräch am Eingang (`TEXT2.jonahEnd`) ist nach Jonahs Vorgabe formuliert.
    Die Lehrerin im Klassenzimmer sagt nur `.....` (`TEXT2.teacherSays`).
    Die Strichliste auf dem Lehrerpult: `TEXT2.strichliste` (Name und Anzahl Striche).
    Was Herr Rosenbleck nach dem Klettern sagt: `TEXT2.strafe`.
    Der Bericht von Jonah und Matthias auf dem Schulhof (`TEXT2.meetUp2`) ist ein Entwurf.
  - Level 3: `TEXT3`. **Offen ist noch der Abschlussdialog im Unbekannten (`TEXT3.finale`, `[Platzhalter]`).**
    Sprecher `jonahOff` und `leonOff` erscheinen ohne Gesicht, als Stimme aus dem Off.
    Alle anderen Zeilen in `TEXT3` sind Entwürfe, ebenso die Bemerkung auf der Urkunde (`ZEUGNIS3.remark`).
    Die Quizfrage steht in `TEXT3.hebelQuiz`, die vier Klausuraufgaben in `TEXT3.klausurFragen`.
    **Level 3 ist gerade eine Baustelle:** Nach dem Hörsaal kommt das Schild `TEXT3.baustelle`, dann geht es
    zurück zur Level-Auswahl. Freischalten: `BAUSTELLE3` in `js/texte.js` auf `false` setzen.
    Zum Testen spielt `index.html?komplett` das ganze Level.
  - Startseite: `GIFT` (Widmung oben, Titel, Gruß unten).
  - Level-Liste für die Auswahl: `LEVELS`. Namen der Figuren: `NAMES`.
  - Lied, Abschiedsbuch-Seite, Zeugnisse und Urkunde: `SONG`, `LETTER`, `ZEUGNIS`, `ZEUGNIS2`, `ZEUGNIS3`.
- **Level 1:** `js/level1.js`
- **Level 2:** `js/level2.js` (Klassenzimmer, Schulhof, Ablauf), `js/level2_flucht.js` (Schulgebäude
  und Lehrer-Rundgänge), `js/level2_spiele.js` (Minispiele)
- **Level 3:** `js/level3.js` (Ablauf aller Phasen), `js/level3_szenen.js` (Hörsaal, Chemiepraktikum, Campus),
  `js/level3_orte.js` (Baguette-Laden, Seminarraum, zuhause, Absolventenfeier, Reaktorhalle, das Unbekannte),
  `js/level3_spiele.js` (Minispiele)

## Vorlagen

Die Vorlagen liegen außerhalb dieses Repos im Ordner darüber:

- Figuren: `Figuren/Level 1` (Leon und Jonah, Grundschule), `Figuren/Level 2` (Leon, Jonah, Matthias, Kavita)
  und `Figuren/Level 3` (Leon und Jonah als Bachelor, Master und PhD, Kadir, Tom, Kavita, Lisa, Prof. Kruis, Prof. Wiggers).
  Daraus sind die Sprites und Porträts in `assets/` entstanden.
- Grundrisse: `Grundrisse/Level 1` (Klassenzimmer, Schulhof) und `Grundrisse/Level 2`
  (Klassenzimmer, 2. Etage, 1. Etage, Erdgeschoss, Schulhof).

Fotos von Schulen, Klassen, der Uni und ihren Leuten (`Radenberg/`, `GymnasiumWuelfrath/`, `UniDuisburgEssen/`)
dienen nur als Vorlage und kommen nicht ins Spiel.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `js/gfx.js` | Pixel-Zeichenhilfen, Schrift, Tastatur und Touch |
| `js/audio.js` | Musik und Soundeffekte (alles synthetisch) |
| `js/chars.js` | Sprite-Figuren (Leon, Jonah, Matthias, Kavita), gezeichnete Kinder und Lehrer |
| `js/props.js` | Möbel, Bäume, Tore, Rutsche, Zaun, Mauer usw. |
| `js/world.js` | Kamera, Kollisionen, Bewegung, Zeichnen der Szene |
| `js/level1.js` | Level 1: Karten nach den Grundrissen, Kinder, Fußball, Fangen, Lied |
| `js/level2_spiele.js` | Level 2: Münz Münz, Tischrennen, Kniewippen, Rundlauf, Klettern |
| `js/level2_flucht.js` | Level 2: Etagen, Treppenhaus, Aula, Lehrer mit Taschenlampen |
| `js/level2.js` | Level 2: Klassenzimmer, Schulhof und Ablauf |
| `js/level3_spiele.js` | Level 3: Hebelionär-Quiz, Titration, Flammenfärbung, Destillation, Beerpong, Baguette, Klausur, Reaktoren |
| `js/level3_szenen.js` | Level 3: Hörsaal MD 163 mit Zeitraffer-Show, Chemiepraktikum, Campus mit den Keksdosen |
| `js/level3_orte.js` | Level 3: Baguette-Laden, Seminarraum, zuhause, Absolventenfeier, Reaktorhalle, das Unbekannte |
| `js/level3.js` | Level 3: Ablauf von Bachelor, Master, PhD und dem Unbekannten, Urkunde |
| `js/main.js` | Startseite, Level-Auswahl, Dialoge, Erinnerungen, Zeugnis und Urkunde |
| `assets/` | Sprites und Porträts der Figuren aus Level 1 bis 3 und Titelbild |

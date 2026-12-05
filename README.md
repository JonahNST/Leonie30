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
3. Noch geheim.

Es gibt insgesamt drei Level.

## Was du anpassen kannst

- **Alle Texte und Dialoge:** `js/texte.js`
  - Level 1: `TEXT`. Offen ist noch das Gespräch mit Jonah im Gebüsch (`TEXT.jonahYard`, `[Platzhalter]`).
    Das Gespräch im Klassenzimmer (`TEXT.jonah`) ist nach Jonahs Vorgabe formuliert.
  - Level 2: `TEXT2`. Noch offen ist das Gespräch am Eingang (`TEXT2.jonahEnd`, `[Platzhalter]`).
    Die Lehrerin im Klassenzimmer sagt nur `.....` (`TEXT2.teacherSays`).
    Die Strichliste auf dem Lehrerpult: `TEXT2.strichliste` (Name und Anzahl Striche).
    Was Herr Rosenbleck nach dem Klettern sagt: `TEXT2.strafe`.
    Der Bericht von Jonah und Matthias auf dem Schulhof (`TEXT2.meetUp2`) ist ein Entwurf.
  - Startseite: `GIFT` (Widmung oben, Titel, Gruß unten).
  - Level-Liste für die Auswahl: `LEVELS`. Namen der Figuren: `NAMES`.
  - Lied, Abschiedsbuch-Seite und Zeugnisse: `SONG`, `LETTER`, `ZEUGNIS`, `ZEUGNIS2`.
- **Level 1:** `js/level1.js`
- **Level 2:** `js/level2.js` (Klassenzimmer, Schulhof, Ablauf), `js/level2_flucht.js` (Schulgebäude
  und Lehrer-Rundgänge), `js/level2_spiele.js` (Minispiele)

## Vorlagen

Die Vorlagen liegen außerhalb dieses Repos im Ordner darüber:

- Figuren: `Figuren/Level 1` (Leon und Jonah, Grundschule) und `Figuren/Level 2` (Leon, Jonah, Matthias, Kavita).
  Daraus sind die Sprites und Porträts in `assets/` entstanden.
- Grundrisse: `Grundrisse/Level 1` (Klassenzimmer, Schulhof) und `Grundrisse/Level 2`
  (Klassenzimmer, 2. Etage, 1. Etage, Erdgeschoss, Schulhof).

Fotos von Schulen und Klassen dienen nur als Vorlage und kommen nicht ins Spiel.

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
| `js/main.js` | Startseite, Level-Auswahl, Dialoge, Erinnerungen, Zeugnis |
| `assets/` | Leon, Jonah, Matthias und Kavita als Sprites, Porträts und Titelbild |

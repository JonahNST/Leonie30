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

## Was du anpassen kannst

- **Alle Texte und Dialoge:** `js/texte.js`
  - Der Dialog zwischen Jonah und Leon ist mit `[Platzhalter]` markiert (`TEXT.jonah`).
  - Spieldauer auf der Startseite: `GIFT.playtime` (zurzeit ein Platzhalter).
  - Level-Liste für die Auswahl: `LEVELS`.
  - Namen der Nebenfiguren: `NAMES`.
  - Lied, Abschiedsbuch-Seite und Zeugnis: `SONG`, `LETTER`, `ZEUGNIS`.
- **Level 1 (Klassenzimmer und Schulhof):** `js/level1.js`

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `js/gfx.js` | Pixel-Zeichenhilfen, Schrift, Tastatur und Touch |
| `js/audio.js` | Musik und Soundeffekte (alles synthetisch) |
| `js/chars.js` | Leon und Jonah aus den Sprite-Bildern, alle anderen Figuren gezeichnet |
| `js/props.js` | Möbel, Bäume, Tore, Rutsche, Zaun, Mauer usw. |
| `js/world.js` | Kamera, Kollisionen, Bewegung, Zeichnen der Szene |
| `js/level1.js` | Level 1: Karten nach den Grundrissen, Kinder, Fußball, Fangen, Lied |
| `js/main.js` | Startseite, Level-Auswahl, Dialoge, Erinnerungen, Zeugnis |
| `assets/` | Leon und Jonah als Sprites, Porträts und Titelbild |

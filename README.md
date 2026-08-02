# ChordDiagrams

Web-App, die zu einem eingegebenen Gitarren-Akkordnamen alle möglichen Griffpositionen auf der Standardstimmung (E-A-D-G-H-e) als SVG-Diagramme anzeigt.

## Features

- Akkordeingabe per Namen (z. B. `C`, `Am`, `F#m7`, `Bb13`, `C/G`)
- Unterstützte Typen: Major, Minor, 7, Maj7, m7, m9, m11, dim, aug, sus2, sus4, 9, 11, 13, 7sus4
- Automatische Berechnung aller spielbaren Griffpositionen
- Sortierung nach Spielbarkeit (wenige Finger, tiefe Lage, offene Saiten bevorzugt)
- Anzeige von 5–8 besten Griffen pro Akkord

## Nutzung

Die App besteht aus reinem HTML, CSS und JavaScript — kein Build-Schritt nötig.

Da ES-Module verwendet werden, muss die App über einen lokalen HTTP-Server geöffnet werden:

```bash
# Beispiel mit Python 3
python3 -m http.server 8080

# Dann im Browser öffnen:
# http://localhost:8080
```

## Dateien

- `index.html` — Eingabefeld und Diagramm-Container
- `style.css` — Layout und Styling
- `app.js` — Einstiegspunkt, verknüpft Eingabe mit Modulen
- `chordParser.js` — Akkordnamen parsen
- `noteTheory.js` — Tonermittlung aus Akkordformeln
- `fretboard.js` — Griffbrett-Modell, Suche und Bewertung
- `renderer.js` — SVG-Diagramme rendern

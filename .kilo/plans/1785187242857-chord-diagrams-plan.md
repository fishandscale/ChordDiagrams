# ChordDiagrams — Implementation Plan

## Goal
Erstelle eine Web-App, die zu einem eingegebenen Gitarren-Akkordnamen alle möglichen Griffpositionen auf der Standardstimmung (E-A-D-G-H-e) als SVG-Diagramme anzeigt.

## Tech Stack
- HTML + CSS + Vanilla JavaScript
- Kein Build-Schritt
- SVG-Rendering im Browser
- Single-Page-Layout (kein Server nötig)

## Akkordeingabe
- Eingabefeld für Akkordnamen wie `C`, `Am`, `F#m7`, `Bb13`, `C/G`
- Parser zerlegt Namen in Grundton, Akkordtyp und ggf. Bassnote

## Unterstützte Akkordtypen
- Grundtypen: Major, Minor, 7, Maj7, m7, dim, aug, sus2, sus4
- Erweiterungen: 9, 11, 13 sowie Kombinationen (z. B. `m9`, `maj9`, `7sus4`)
- Slash-Chords (Bassnote getrennt)

## Algorithmus
1. **Tonermittlung:** Aus Akkordformel die benötigten Töne ableiten (z. B. Cmaj7 → C, E, G, B)
2. **Griffbrett-Suche:** Für alle Saiten × Bünde (z. B. Bund 0–15) prüfen, ob die gesetzten Töne die Akkordformel erfüllen
3. **Filterung:** Nur Griffe behalten, die mindestens 3 verschiedene Akkordtöne enthalten
4. **Bewertung ("Spielbarkeit"):**
   - Weniger Finger = besser
   - Tiefere Lage = besser
   - Offene Saiten (Bund 0) bevorzugt gegenüber gegriffenen Saiten
   - Barre-Griffe leicht schlechter bewertet
5. **Sortierung:** Nach Bewertung absteigend
6. **Anzeige:** Top 5–8 Griffpositionen

## UI/UX
- Eingabefeld oben, darunter die Diagramme in einem Raster
- Jedes Diagramm zeigt:
  - 6 Saiten (vertikal)
  - Bünde (horizontal, ca. Bund 0–5 oder 0–4 je nach Position)
  - Fingerpositionen als Punkte mit Tonbezeichnung
  - "X" für stumme Saiten
  - "O" für offene Saiten
  - optional: Lagenbezeichnung (z. B. "5. Lage")
- Keine externe Bibliothek, reines SVG

## Dateistruktur
```
index.html
style.css
app.js
  ├── chordParser.js       — Akkordnamen parsen
  ├── noteTheory.js        — Tonhöhen, Formeln, Intervallberechnung
  ├── fretboard.js         — Griffbrett-Modell, Suche, Bewertung
  └── renderer.js          — SVG-Diagramme erzeugen
```

## Iterative Umsetzungsschritte
1. Projektgerüst: `index.html`, `style.css`, `app.js`
2. Akkord-Parser + Tonlehre (einfache Akkorde: C, D, Am…)
3. Griffbrett-Modell (Standardstimmung, Töne pro Saite/Bund)
4. Griff-Suche + Bewertung (Spielbarkeit, Sortierung)
5. SVG-Renderer (Diagramme mit Saiten, Bünden, X/O, Punkten)
6. Integration + Feinschliff (Eingabe-Listener, Fehlerbehandlung)
7. Manuelle Validierung (gängige + komplexe Akkorde)

## Validierung
- Manuelles Testen mit gängigen Akkorden: C, D, E, A, G, Am, Em, Dm, F, F#m, B7, Cmaj7, Am7, Dm7, G7, C/G
- Edge Cases: Akkorde mit Erweiterungen (Cmaj9, F#m11), sus-Chords, Slash-Chords
- Prüfung, dass keine leeren oder falschen Diagramme angezeigt werden

## Risiken
- Akkordformel-Parser könnte bei seltenen Schreibweisen versagen → zuerst nur gängige Notationen unterstützen
- Performance bei umfangreicher Suche → Suchraum begrenzen (z. B. Bund 0–15), ggf. Heuristiken voranstellen

## Ausgeschlossen (Scope)
- Alternative Stimmungen
- Akkordbibliothek mit gespeicherten Standard-Griffen (statt echter Suche)
- Build-Tool, Tests, CI/CD

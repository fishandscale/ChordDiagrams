import { parseChord } from './chordParser.js';
import { getChordNotes } from './noteTheory.js';
import { searchFingerings } from './fretboard.js';
import { renderDiagrams } from './renderer.js';

const input = document.getElementById('chordInput');
const results = document.getElementById('results');
const errorEl = document.getElementById('error');

input.addEventListener('input', () => {
  const value = input.value.trim();
  if (!value) {
    results.innerHTML = '';
    errorEl.classList.add('hidden');
    return;
  }

  const parsed = parseChord(value);
  if (!parsed) {
    errorEl.textContent = 'Unbekannter Akkord: ' + value;
    errorEl.classList.remove('hidden');
    results.innerHTML = '';
    return;
  }

  const notes = getChordNotes(parsed.root, parsed.type);
  if (!notes) {
    errorEl.textContent = 'Akkordtyp nicht unterstützt: ' + parsed.type;
    errorEl.classList.remove('hidden');
    results.innerHTML = '';
    return;
  }

  const fingerings = searchFingerings(notes, parsed.bass || null);
  renderDiagrams(fingerings, results);
  errorEl.classList.add('hidden');
});

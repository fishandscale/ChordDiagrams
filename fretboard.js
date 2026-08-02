export const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export const STRINGS = [
  { name: 'E', note: 'E' },
  { name: 'A', note: 'A' },
  { name: 'D', note: 'D' },
  { name: 'G', note: 'G' },
  { name: 'B', note: 'B' },
  { name: 'e', note: 'E' }
];

const MAX_FRET = 15;
const MIN_NOTES = 3;

function getNoteOnString(stringIndex, fret) {
  const openIndex = NOTES.indexOf(STRINGS[stringIndex].note);
  return NOTES[(openIndex + fret) % 12];
}

function scoreFingering(frets) {
  const played = [];
  let openStrings = 0;
  let barreCount = 0;
  const fretCounts = {};

  for (let s = 0; s < 6; s++) {
    const fret = frets[s];
    if (fret === 0) {
      openStrings++;
    } else if (fret !== null) {
      played.push(fret);
      fretCounts[fret] = (fretCounts[fret] || 0) + 1;
    }
  }

  const fingers = played.length;

  for (const fret in fretCounts) {
    if (fretCounts[fret] >= 2) {
      barreCount++;
    }
  }

  const maxFret = Math.max(...played, 0);
  const minFret = played.length ? Math.min(...played) : 0;

  let score = 0;
  score -= fingers * 10;
  score -= maxFret * 2;
  score += openStrings * 5;
  score -= barreCount * 8;
  score += (minFret <= 3 ? 5 : 0);

  return score;
}

export function searchFingerings(notes, bass) {
  const results = [];

  const requiredNotes = new Set(notes);

  const stringOptions = [];
  for (let s = 0; s < 6; s++) {
    const options = [];
    for (let f = 0; f <= MAX_FRET; f++) {
      const note = getNoteOnString(s, f);
      if (requiredNotes.has(note)) {
        options.push(f);
      }
    }
    stringOptions.push(options);
  }

  function backtrack(stringIndex, current) {
    if (stringIndex === 6) {
      const playedNotes = new Set();
      let hasBass = !bass;

      for (let s = 0; s < 6; s++) {
        const fret = current[s];
        if (fret === 0) {
          const note = getNoteOnString(s, 0);
          playedNotes.add(note);
          if (bass && note === bass) hasBass = true;
        } else if (fret !== null) {
          const note = getNoteOnString(s, fret);
          playedNotes.add(note);
          if (bass && note === bass) hasBass = true;
        }
      }

      const hasAllNotes = [...requiredNotes].every(n => playedNotes.has(n));

      if (playedNotes.size >= MIN_NOTES && hasAllNotes && hasBass) {
        const score = scoreFingering(current);
        results.push({ frets: [...current], score, notes: [...playedNotes] });
      }
      return;
    }

    const options = stringOptions[stringIndex];
    if (options.length === 0) {
      current.push(null);
      backtrack(stringIndex + 1, current);
      current.pop();
      return;
    }

    current.push(null);
    backtrack(stringIndex + 1, current);
    current.pop();

    for (const fret of options) {
      current.push(fret);
      backtrack(stringIndex + 1, current);
      current.pop();
    }
  }

  backtrack(0, []);

  results.sort((a, b) => b.score - a.score);

  const byPosition = new Map();
  for (const r of results) {
    const maxFret = Math.max(...r.frets.filter(f => f !== null), 0);
    const pos = getPositionName(maxFret);
    if (!byPosition.has(pos)) byPosition.set(pos, []);
    byPosition.get(pos).push(r);
  }

  const unique = [];
  for (const [, items] of byPosition) {
    for (let i = 0; i < Math.min(3, items.length); i++) {
      unique.push(items[i]);
    }
  }

  return unique;
}

function getPositionName(maxFret) {
  if (maxFret === 0) return 'Open';
  if (maxFret <= 4) return '1. Lage';
  if (maxFret <= 8) return '5. Lage';
  if (maxFret <= 12) return '9. Lage';
  return 'Höhere Lage';
}

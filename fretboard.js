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

  const unique = [];
  const seen = new Set();
  for (const r of results) {
    const key = r.frets.map(f => f ?? 'x').join(',');
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(r);
    }
    if (unique.length >= 8) break;
  }

  return unique;
}

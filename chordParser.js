const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT_TO_SHARP = { 'Db': 'C#', 'Eb': 'D#', 'Gb': 'F#', 'Ab': 'G#', 'Bb': 'A#' };

const CHORD_TYPES = [
  'maj9', 'm9', 'm11', 'maj7', 'm7', '7sus4', 'sus4', 'sus2', 'dim', 'aug', 'maj', 'm',
  '9', '11', '13', '7', ''
];

function normalizeNote(note) {
  const upper = note.charAt(0).toUpperCase() + note.slice(1);
  if (FLAT_TO_SHARP[upper]) return FLAT_TO_SHARP[upper];
  if (NOTES.includes(upper)) return upper;
  return null;
}

export function parseChord(input) {
  const str = input.trim();
  if (!str) return null;

  let bass = null;
  let chordPart = str;

  const slashIndex = str.lastIndexOf('/');
  if (slashIndex > 0) {
    const potentialBass = str.slice(slashIndex + 1).trim();
    const normalizedBass = normalizeNote(potentialBass);
    if (normalizedBass) {
      bass = normalizedBass;
      chordPart = str.slice(0, slashIndex).trim();
    }
  }

  let root = null;
  let type = '';

  if (chordPart.length === 0) return null;

  root = normalizeNote(chordPart.slice(0, 2));
  if (!root) {
    root = normalizeNote(chordPart.slice(0, 1));
  }
  if (!root) return null;

  const suffix = chordPart.slice(root.length);

  for (const t of CHORD_TYPES) {
    if (suffix.toLowerCase() === t.toLowerCase()) {
      type = t;
      break;
    }
  }

  if (type === '' && suffix !== '') return null;

  return { root, type, bass };
}

const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

const CHORD_FORMULAS = {
  '': [0, 4, 7],
  'm': [0, 3, 7],
  '7': [0, 4, 7, 10],
  'maj7': [0, 4, 7, 11],
  'm7': [0, 3, 7, 10],
  'm9': [0, 3, 7, 10, 14],
  'm11': [0, 3, 7, 10, 14, 17],
  'maj9': [0, 4, 7, 11, 14],
  'dim': [0, 3, 6],
  'aug': [0, 4, 8],
  'sus2': [0, 2, 7],
  'sus4': [0, 5, 7],
  '9': [0, 4, 7, 10, 14],
  '11': [0, 4, 7, 10, 14, 17],
  '13': [0, 4, 7, 10, 14, 21],
  '7sus4': [0, 5, 7, 10]
};

export function getChordNotes(root, type) {
  const formula = CHORD_FORMULAS[type];
  if (!formula) return null;

  const rootIndex = NOTES.indexOf(root);
  if (rootIndex === -1) return null;

  return formula.map(interval => {
    const index = (rootIndex + interval) % 12;
    return NOTES[index];
  });
}

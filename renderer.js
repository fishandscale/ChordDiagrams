import { NOTES, STRINGS } from './fretboard.js';

const svgNS = 'http://www.w3.org/2000/svg';

export function renderDiagrams(fingerings, container) {
  container.innerHTML = '';

  fingerings.forEach((fingering, index) => {
    const card = document.createElement('div');
    card.className = 'diagram-card';

    const title = document.createElement('h3');
    title.textContent = `Position ${index + 1}`;
    card.appendChild(title);

    const svg = createDiagram(fingering);
    card.appendChild(svg);

    container.appendChild(card);
  });
}

function createDiagram(fingering) {
  const svg = document.createElementNS(svgNS, 'svg');
  const width = 200;
  const height = 280;
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('width', width);
  svg.setAttribute('height', height);

  const frets = fingering.frets;
  const maxFret = Math.max(...frets.filter(f => f !== null), 0);
  const startFret = maxFret <= 4 ? 0 : maxFret - 4;

  const paddingX = 20;
  const paddingTop = 40;
  const paddingBottom = 20;
  const availableWidth = width - paddingX * 2;
  const availableHeight = height - paddingTop - paddingBottom;
  const stringSpacing = availableWidth / 5;
  const fretSpacing = availableHeight / 4;

  for (let i = 0; i < 6; i++) {
    const x = paddingX + i * stringSpacing;
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', x);
    line.setAttribute('y1', paddingTop);
    line.setAttribute('x2', x);
    line.setAttribute('y2', paddingTop + availableHeight);
    line.setAttribute('stroke', '#333');
    line.setAttribute('stroke-width', '1');
    svg.appendChild(line);
  }

  for (let i = 0; i <= 4; i++) {
    const y = paddingTop + i * fretSpacing;
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', paddingX);
    line.setAttribute('y1', y);
    line.setAttribute('x2', paddingX + availableWidth);
    line.setAttribute('y2', y);
    line.setAttribute('stroke', '#333');
    line.setAttribute('stroke-width', '1');
    svg.appendChild(line);
  }

  const nutLine = document.createElementNS(svgNS, 'line');
  nutLine.setAttribute('x1', paddingX);
  nutLine.setAttribute('y1', paddingTop);
  nutLine.setAttribute('x2', paddingX + availableWidth);
  nutLine.setAttribute('y2', paddingTop);
  nutLine.setAttribute('stroke', '#333');
  nutLine.setAttribute('stroke-width', '3');
  svg.appendChild(nutLine);

  for (let i = 0; i <= 4; i++) {
    const fretNum = startFret + i;
    const text = document.createElementNS(svgNS, 'text');
    text.setAttribute('x', paddingX - 8);
    text.setAttribute('y', paddingTop + i * fretSpacing + fretSpacing / 2 + 4);
    text.setAttribute('text-anchor', 'end');
    text.setAttribute('font-size', '10');
    text.setAttribute('fill', '#666');
    text.textContent = fretNum;
    svg.appendChild(text);
  }

  const positionText = document.createElementNS(svgNS, 'text');
  positionText.setAttribute('x', width / 2);
  positionText.setAttribute('y', 14);
  positionText.setAttribute('text-anchor', 'middle');
  positionText.setAttribute('font-size', '11');
  positionText.setAttribute('font-weight', 'bold');
  positionText.setAttribute('fill', '#333');
  positionText.textContent = getPositionName(maxFret);
  svg.appendChild(positionText);

  for (let s = 0; s < 6; s++) {
    const fret = frets[s];
    const x = paddingX + s * stringSpacing;

    if (fret === null) {
      const text = document.createElementNS(svgNS, 'text');
      text.setAttribute('x', x);
      text.setAttribute('y', paddingTop - 8);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('font-size', '14');
      text.setAttribute('font-weight', 'bold');
      text.setAttribute('fill', '#d9534f');
      text.textContent = 'X';
      svg.appendChild(text);
      continue;
    }

    if (fret === 0) {
      const text = document.createElementNS(svgNS, 'text');
      text.setAttribute('x', x);
      text.setAttribute('y', paddingTop - 8);
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('font-size', '14');
      text.setAttribute('font-weight', 'bold');
      text.setAttribute('fill', '#5cb85c');
      text.textContent = 'O';
      svg.appendChild(text);
      continue;
    }

    const relativeFret = fret - startFret;
    const y = paddingTop + (relativeFret - 0.5) * fretSpacing;

    const circle = document.createElementNS(svgNS, 'circle');
    circle.setAttribute('cx', x);
    circle.setAttribute('cy', y);
    circle.setAttribute('r', 12);
    circle.setAttribute('fill', '#4a90d9');
    circle.setAttribute('stroke', '#333');
    circle.setAttribute('stroke-width', '1');
    svg.appendChild(circle);

    const openIndex = NOTES.indexOf(STRINGS[s].note);
    const note = NOTES[(openIndex + fret) % 12];

    const text = document.createElementNS(svgNS, 'text');
    text.setAttribute('x', x);
    text.setAttribute('y', y + 4);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('font-size', '10');
    text.setAttribute('font-weight', 'bold');
    text.setAttribute('fill', 'white');
    text.textContent = note;
    svg.appendChild(text);
  }

  return svg;
}

function getPositionName(maxFret) {
  if (maxFret === 0) return 'Open';
  if (maxFret <= 4) return '1. Lage';
  if (maxFret <= 8) return '5. Lage';
  if (maxFret <= 12) return '9. Lage';
  return 'Höhere Lage';
}

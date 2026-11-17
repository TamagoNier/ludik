/**
 * Generates a box-style SVG cover for every game of the local catalog.
 *
 * Usage (from the repo root): npm run covers
 *
 * Writes public/games/<id>.svg. A real box photo listed in src/data/covers.ts
 * takes precedence in the app. Colors are the brand palette
 * (docs/design/tokens.md).
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const ROOT = new URL('..', import.meta.url);
const CATALOG = new URL('src/data/catalog/', ROOT);
const OUT = new URL('public/games/', ROOT);

const TONES = {
  encre: ['#1E2733', '#2C3948'],
  braise: ['#E0552D', '#C94824'],
  violet: ['#7B54B9', '#6A46A3'],
  prune: ['#4B4453', '#5C5466'],
};
const CREME = '#FFFBF4';
const SABLE = '#E9E1D2';
const CORAIL = '#F7755B';
const STYLE_LABELS = {
  ambiance: 'AMBIANCE',
  strategie: 'STRATÉGIE',
  cooperatif: 'COOPÉRATIF',
  familial: 'FAMILIAL',
};

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** A light geometric pattern that hints at the game style. */
function motif(style, shade) {
  const shapes = [];
  if (style === 'strategie') {
    const hex = [[0, -1], [0.87, -0.5], [0.87, 0.5], [0, 1], [-0.87, 0.5], [-0.87, -0.5]];
    for (let row = 0; row < 7; row += 1) {
      for (let col = 0; col < 5; col += 1) {
        const x = 30 + col * 70 + (row % 2 ? 35 : 0);
        const y = 40 + row * 60;
        const points = hex.map(([dx, dy]) => `${(x + 26 * dx).toFixed(1)},${(y + 26 * dy).toFixed(1)}`).join(' ');
        shapes.push(`<polygon points="${points}" fill="none" stroke="${shade}" stroke-width="3"/>`);
      }
    }
  } else if (style === 'cooperatif') {
    for (let row = 0; row < 6; row += 1) {
      for (let col = 0; col < 3; col += 1) {
        const cx = 50 + col * 95;
        const cy = 45 + row * 65;
        shapes.push(`<circle cx="${cx}" cy="${cy}" r="24" fill="none" stroke="${shade}" stroke-width="3"/>`);
        shapes.push(`<circle cx="${cx + 30}" cy="${cy}" r="24" fill="none" stroke="${shade}" stroke-width="3"/>`);
      }
    }
  } else if (style === 'ambiance') {
    for (let row = 0; row < 6; row += 1) {
      for (let col = 0; col < 3; col += 1) {
        const x = 20 + col * 95 + (row % 2 ? 30 : 0);
        const y = 25 + row * 65;
        shapes.push(
          `<path d="M${x} ${y} h60 a12 12 0 0 1 12 12 v22 a12 12 0 0 1 -12 12 h-34 l-14 12 v-12 h-12 a12 12 0 0 1 -12 -12 v-22 a12 12 0 0 1 12 -12z" fill="${shade}"/>`,
        );
      }
    }
  } else {
    for (let row = 0; row < 6; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        const x = 40 + col * 70 + (row % 2 ? 35 : 0);
        const y = 40 + row * 68;
        shapes.push(
          `<circle cx="${x}" cy="${y - 20}" r="10" fill="${shade}"/><path d="M${x - 22} ${y + 24} l8 -26 l-10 -6 a4 4 0 0 1 2 -7 h44 a4 4 0 0 1 2 7 l-10 6 l8 26z" fill="${shade}"/>`,
        );
      }
    }
  }
  return shapes.join('\n    ');
}

function wrap(text, width) {
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if (line && `${line} ${word}`.length > width) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Wraps the title to fit the box front; long titles get a smaller font. */
function titleLines(title) {
  const clean = title.replace(/:/g, ' :');
  for (const width of [10, 13, 16, 20]) {
    const lines = wrap(clean, width);
    if (lines.length <= 3) return lines;
  }
  return wrap(clean, 20).slice(0, 4);
}

function cover(game) {
  const [base, shade] = TONES[game.tone];
  const lines = titleLines(game.title);
  const longest = Math.max(...lines.map((line) => line.length));
  const size = longest <= 8 ? 46 : longest <= 10 ? 40 : longest <= 13 ? 34 : longest <= 16 ? 28 : 22;
  const lineHeight = size * 1.1;
  const start = 205 - (lineHeight * lines.length) / 2 + size * 0.8;
  const text = lines
    .map(
      (line, index) =>
        `<text x="150" y="${(start + index * lineHeight).toFixed(1)}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${CREME}" letter-spacing="-0.5">${escape(line)}</text>`,
    )
    .join('\n    ');
  const max = game.max >= 7 ? '7+' : `${game.max}`;
  const players = game.min === game.max ? `${game.min}` : `${game.min}–${max}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" role="img" aria-label="${escape(game.title)}">
  <rect width="300" height="400" rx="18" fill="${base}"/>
  <g opacity="0.55">
    ${motif(game.style, shade)}
  </g>
  <rect x="18" y="18" width="264" height="364" rx="12" fill="none" stroke="${CREME}" stroke-opacity="0.5" stroke-width="2"/>
  <rect x="34" y="110" width="232" height="190" rx="14" fill="${base}" fill-opacity="0.92"/>
  <g font-family="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif">
    <text x="150" y="80" text-anchor="middle" font-size="15" font-weight="700" fill="${SABLE}" letter-spacing="2">${STYLE_LABELS[game.style]}</text>
    ${text}
    <text x="150" y="352" text-anchor="middle" font-size="17" font-weight="700" fill="${CREME}">${players} joueurs · ${game.duration} min · ${game.age}+</text>
  </g>
  <circle cx="150" cy="326" r="3" fill="${CORAIL}"/>
</svg>
`;
}

function parseCatalog() {
  const games = [];
  for (const file of readdirSync(CATALOG).filter((name) => name.endsWith('.ts')).sort()) {
    const source = readFileSync(new URL(file, CATALOG), 'utf8');
    for (const block of source.match(/\{\n {4}id:[\s\S]*?\n {2}\}/g) ?? []) {
      const field = (name) => {
        const match = block.match(new RegExp(`^ {4}${name}: (.+),$`, 'm'));
        if (!match) throw new Error(`Missing ${name} in ${file}`);
        const value = match[1];
        return value.startsWith("'") ? value.slice(1, -1).replace(/\\'/g, "'") : value;
      };
      games.push({
        id: field('id'),
        title: field('title'),
        tone: field('tone'),
        style: field('style'),
        min: Number(field('minPlayers')),
        max: Number(field('maxPlayers')),
        duration: Number(field('duration')),
        age: Number(field('minAge')),
      });
    }
  }
  return games;
}

mkdirSync(OUT, { recursive: true });
const games = parseCatalog();
for (const game of games) writeFileSync(new URL(`${game.id}.svg`, OUT), cover(game));
console.log(`${games.length} covers written to public/games/`);

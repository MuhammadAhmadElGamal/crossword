import fetchPuzzle from './fetchPuzzle.js';
import normalizeGrid from './normalizeGrid.js';
import normalizeClues from './normalizeClues.js';
import buildNumberMap from './buildNumberMap.js';
import buildPageHtml from './buildPageHtml.js';

export default async function renderPage() {
  const raw = await fetchPuzzle();
  const grid = normalizeGrid(raw.grid ?? raw.cells ?? raw.gridData ?? []);
  const acrossClues = normalizeClues(raw.across ?? raw.acrossClues ?? raw.across_clues);
  const downClues = normalizeClues(raw.down ?? raw.downClues ?? raw.down_clues);
  const numbers = buildNumberMap(grid);
  return buildPageHtml(grid, numbers, acrossClues, downClues);
}

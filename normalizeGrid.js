export default function normalizeGrid(gridRaw) {
  if (!Array.isArray(gridRaw)) {
    return [];
  }

  return gridRaw.map((row) => {
    if (typeof row === 'string') {
      return row.split('');
    }

    if (Array.isArray(row)) {
      return row;
    }

    if (typeof row === 'object' && row !== null) {
      return Object.values(row).map((cell) => cell?.letter ?? cell?.value ?? cell?.solution ?? cell ?? '');
    }

    return [row];
  });
}

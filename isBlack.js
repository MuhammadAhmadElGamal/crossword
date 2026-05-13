export default function isBlack(cell) {
  if (cell === null || cell === undefined) {
    return true;
  }
  const text = String(cell).trim();
  return text === '' || text === '#' || text === '.' || text === '0';
}

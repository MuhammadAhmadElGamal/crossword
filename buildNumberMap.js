import isBlack from './isBlack.js';

export default function buildNumberMap(grid) {
  const numbers = Array.from({ length: grid.length }, () => []);
  let counter = 1;

  for (let row = 0; row < grid.length; row += 1) {
    numbers[row] = Array.from({ length: grid[row].length }, () => '');

    for (let col = 0; col < grid[row].length; col += 1) {
      const cell = grid[row][col];
      if (isBlack(cell)) {
        continue;
      }

      const leftBlack = col === 0 || isBlack(grid[row][col - 1]);
      const topBlack = row === 0 || isBlack(grid[row - 1]?.[col]);

      if (leftBlack || topBlack) {
        numbers[row][col] = String(counter);
        counter += 1;
      }
    }
  }

  return numbers;
}

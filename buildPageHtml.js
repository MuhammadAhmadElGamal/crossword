import escapeHtml from './escapeHtml.js';
import isBlack from './isBlack.js';

export default function buildPageHtml(grid, numbers, acrossClues, downClues) {
  const rows = grid
    .map((row, rowIndex) => {
      const cells = row
        .map((cell, colIndex) => {
          if (isBlack(cell)) {
            return '<td class="block"></td>';
          }
          const solution = escapeHtml(String(cell).trim().toUpperCase());
          const number = numbers[rowIndex][colIndex];
          return `
            <td class="cell">
              <div class="number">${number}</div>
              <input type="text" maxlength="1" data-solution="${solution}" autocomplete="off" />
            </td>
          `;
        })
        .join('');
      return `<tr>${cells}</tr>`;
    })
    .join('');

  const clueList = (clues) =>
    clues
      .map((item) => `<li><strong>${escapeHtml(item.label)}</strong> ${escapeHtml(item.clue)}</li>`)
      .join('');

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Crossword App</title>
  <style>
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      margin: 0;
      padding: 20px;
      background: #f8f7f3;
      color: #222;
    }
    h1 {
      margin-top: 0;
    }
    .toolbar {
      margin-bottom: 20px;
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
    button {
      padding: 10px 16px;
      border: none;
      border-radius: 8px;
      background: #2f8bfd;
      color: #fff;
      cursor: pointer;
      font-weight: 600;
    }
    button:hover {
      background: #1f6fd3;
    }
    .board {
      overflow-x: auto;
      margin-bottom: 20px;
    }
    table {
      border-collapse: collapse;
      margin: 0 auto;
      background: #fff;
    }
    td {
      width: 42px;
      height: 42px;
      border: 1px solid #bbb;
      position: relative;
      text-align: center;
      vertical-align: middle;
    }
    .block {
      background: #222;
      border-color: #222;
    }
    .cell input {
      width: 100%;
      height: 100%;
      border: none;
      text-align: center;
      font-size: 1.1rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      background: transparent;
      color: #111;
      outline: none;
      padding-top: 10px;
    }
    .cell .number {
      position: absolute;
      top: 2px;
      left: 3px;
      font-size: 0.65rem;
      color: #555;
    }
    .clues {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }
    .clue-group {
      background: #fff;
      border-radius: 16px;
      padding: 16px;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
    }
    .clue-group h2 {
      margin-top: 0;
      font-size: 1rem;
    }
    ul {
      list-style: none;
      padding-left: 0;
      margin: 0;
    }
    li {
      margin-bottom: 10px;
      line-height: 1.4;
    }
  </style>
</head>
<body>
  <h1>Local Crossword</h1>
  <div class="toolbar">
    <button id="reveal">Reveal answers</button>
    <button id="clear">Clear entries</button>
    <button id="refresh">Load new puzzle</button>
  </div>
  <div class="board">
    <table>${rows}</table>
  </div>
  <div class="clues">
    <section class="clue-group">
      <h2>Across</h2>
      <ul>${clueList(acrossClues)}</ul>
    </section>
    <section class="clue-group">
      <h2>Down</h2>
      <ul>${clueList(downClues)}</ul>
    </section>
  </div>
  <script>
    const cells = Array.from(document.querySelectorAll('input[data-solution]'));
    const revealButton = document.getElementById('reveal');
    const clearButton = document.getElementById('clear');
    const refreshButton = document.getElementById('refresh');

    revealButton.addEventListener('click', () => {
      cells.forEach((input) => {
        input.value = input.dataset.solution || '';
      });
    });

    clearButton.addEventListener('click', () => {
      cells.forEach((input) => {
        input.value = '';
      });
    });

    refreshButton.addEventListener('click', () => {
      window.location.search = '?refresh=' + Date.now();
    });

    cells.forEach((input) => {
      input.addEventListener('input', (event) => {
        event.target.value = event.target.value.toUpperCase().slice(0, 1);
      });
    });
  </script>
</body>
</html>`;
}

const board = document.getElementById('board');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const overlay = document.getElementById('overlay');
const resultMessage = document.getElementById('resultMessage');
const playAgainBtn = document.getElementById('playAgain');

let cells = [];
let currentPlayer = 'X';
let gameActive = true;

function createBoard() {
  board.innerHTML = '';
  cells = [];
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', handleCellClick);
    board.appendChild(cell);
    cells.push('');
  }
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function handleCellClick(e) {
  const index = e.target.dataset.index;
  if (cells[index] !== '' || !gameActive) return;

  cells[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWin()) {
    showResult(`Player ${currentPlayer} wins!`);
    gameActive = false;
    return;
  }

  if (cells.every(cell => cell !== '')) {
    showResult(`It's a Tie!`);
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWin() {
  const winConditions = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  return winConditions.some(condition => {
    const [a,b,c] = condition;
    return cells[a] && cells[a] === cells[b] && cells[a] === cells[c];
  });
}

function showResult(message) {
  resultMessage.textContent = message;
  overlay.style.display = 'flex';
}

resetBtn.addEventListener('click', resetGame);
playAgainBtn.addEventListener('click', () => {
  overlay.style.display = 'none';
  resetGame();
});

function resetGame() {
  currentPlayer = 'X';
  gameActive = true;
  createBoard();
}

createBoard();

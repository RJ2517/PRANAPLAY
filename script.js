// Select all needed elements
const cells = document.querySelectorAll(".cell");
const statusDisplay = document.getElementById("status");
const resetButton = document.getElementById("reset");

// Game variables
let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let isGameActive = true;

// Winning positions
const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Click event on each cell
cells.forEach(cell => {
  cell.addEventListener("click", handleCellClick);
});

// Handle click
function handleCellClick(event) {
  const index = event.target.getAttribute("data-index");

  if (board[index] !== "" || !isGameActive) return;

  board[index] = currentPlayer;
  event.target.textContent = currentPlayer;

  checkWinner();
}

// Check winner or tie
function checkWinner() {
  let roundWon = false;

  for (let condition of winningConditions) {
    const [a, b, c] = condition;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      roundWon = true;
      highlightWinner(condition);
      break;
    }
  }

  if (roundWon) {
    statusDisplay.textContent = `🎉 Player ${currentPlayer} Wins!`;
    isGameActive = false;
    return;
  }

  if (!board.includes("")) {
    statusDisplay.textContent = "It's a Tie!";
    isGameActive = false;
    return;
  }

  // Switch player
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusDisplay.textContent = `Player ${currentPlayer}'s Turn`;
}

// Highlight winning cells
function highlightWinner(indices) {
  indices.forEach(i => cells[i].classList.add("winner"));
}

// Reset button
resetButton.addEventListener("click", resetGame);

// Reset game
function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  isGameActive = true;
  statusDisplay.textContent = `Player X's Turn`;

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("winner");
  });
}

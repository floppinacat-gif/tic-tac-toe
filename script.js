// Change these if your image files have different names
const IMAGES = {
  X: "PICS/X.png",
  O: "PICS/O.png"
};

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;

function handleClick(index) {
  // Ignore taken squares and clicks after the game ends
  if (gameOver || board[index] !== "") return;

  board[index] = currentPlayer;

  const img = document.createElement("img");
  img.src = IMAGES[currentPlayer];
  img.alt = currentPlayer;
  cells[index].appendChild(img);

  const winningLine = WINNING_LINES.find(line =>
    line.every(i => board[i] === currentPlayer)
  );

  if (winningLine) {
    winningLine.forEach(i => cells[i].classList.add("win"));
    statusText.textContent = `${currentPlayer} wins!`;
    gameOver = true;
  } else if (!board.includes("")) {
    statusText.textContent = "It's a draw!";
    gameOver = true;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `${currentPlayer}'s turn`;
  }
}

function restartGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  statusText.textContent = "X's turn";

  cells.forEach(cell => {
    cell.innerHTML = "";
    cell.classList.remove("win");
  });
}

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => handleClick(index));
});

restartButton.addEventListener("click", restartGame);
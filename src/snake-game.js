import {
  GRID_SIZE,
  createInitialState,
  queueDirection,
  stepGame,
  togglePause
} from "./snake-logic.js";

const TICK_MS = 140;
const boardElement = document.querySelector("#board");
const scoreElement = document.querySelector("#score");
const messageElement = document.querySelector("#message");
const pauseButton = document.querySelector("#pause-button");
const restartButton = document.querySelector("#restart-button");
const directionButtons = document.querySelectorAll("[data-direction]");

let state = createInitialState();
let tickHandle = null;

renderBoard();
render();
startLoop();

window.addEventListener("keydown", (event) => {
  const direction = keyToDirection(event.key);
  if (!direction) {
    if (event.key === " ") {
      event.preventDefault();
      state = togglePause(state);
      render();
    }
    return;
  }

  event.preventDefault();
  state = queueDirection(state, direction);
  render();
});

pauseButton.addEventListener("click", () => {
  state = togglePause(state);
  render();
});

restartButton.addEventListener("click", restartGame);

for (const button of directionButtons) {
  button.addEventListener("click", () => {
    state = queueDirection(state, button.dataset.direction);
    render();
  });
}

function startLoop() {
  tickHandle = window.setInterval(() => {
    const nextState = stepGame(state);
    if (nextState !== state) {
      state = nextState;
      render();
    }
  }, TICK_MS);
}

function restartGame() {
  state = createInitialState({ gridSize: GRID_SIZE });
  render();
}

function renderBoard() {
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < GRID_SIZE * GRID_SIZE; index += 1) {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.dataset.index = String(index);
    fragment.append(cell);
  }
  boardElement.append(fragment);
}

function render() {
  const snakeCells = new Set(state.snake.map((segment) => toIndex(segment.x, segment.y)));
  const foodIndex = state.food ? toIndex(state.food.x, state.food.y) : null;
  const cells = boardElement.children;

  for (let index = 0; index < cells.length; index += 1) {
    const cell = cells[index];
    cell.className = "cell";
    if (snakeCells.has(index)) {
      cell.classList.add("cell--snake");
    } else if (foodIndex === index) {
      cell.classList.add("cell--food");
    }
  }

  scoreElement.textContent = String(state.score);
  pauseButton.textContent = state.status === "paused" ? "Resume" : "Pause";
  messageElement.textContent = getMessage(state.status);
}

function getMessage(status) {
  switch (status) {
    case "running":
      return "Use arrow keys, WASD, or the buttons to steer.";
    case "paused":
      return "Paused. Press Space or Resume when you are ready.";
    case "game-over":
      return "Game over. Press Restart to try again.";
    case "won":
      return "Board cleared. Press Restart to play again.";
    case "idle":
    default:
      return "Press any arrow key or WASD to start.";
  }
}

function keyToDirection(key) {
  switch (key.toLowerCase()) {
    case "arrowup":
    case "w":
      return "up";
    case "arrowdown":
    case "s":
      return "down";
    case "arrowleft":
    case "a":
      return "left";
    case "arrowright":
    case "d":
      return "right";
    default:
      return null;
  }
}

function toIndex(x, y) {
  return y * GRID_SIZE + x;
}

window.addEventListener("beforeunload", () => {
  if (tickHandle) {
    window.clearInterval(tickHandle);
  }
});

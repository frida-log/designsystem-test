export const GRID_SIZE = 16;

export const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 }
};

export function createInitialState(options = {}) {
  const gridSize = options.gridSize ?? GRID_SIZE;
  const middle = Math.floor(gridSize / 2);
  const snake = options.snake ?? [
    { x: middle, y: middle },
    { x: middle - 1, y: middle },
    { x: middle - 2, y: middle }
  ];
  const direction = options.direction ?? "right";
  const pendingDirection = options.pendingDirection ?? direction;
  const food = options.food ?? placeFood(snake, gridSize, options.randomFn);

  return {
    gridSize,
    snake,
    direction,
    pendingDirection,
    food,
    score: options.score ?? 0,
    status: options.status ?? "idle"
  };
}

export function placeFood(snake, gridSize, randomFn = Math.random) {
  const occupied = new Set(snake.map(toKey));
  const cells = [];

  for (let y = 0; y < gridSize; y += 1) {
    for (let x = 0; x < gridSize; x += 1) {
      const cell = { x, y };
      if (!occupied.has(toKey(cell))) {
        cells.push(cell);
      }
    }
  }

  if (cells.length === 0) {
    return null;
  }

  const index = Math.floor(randomFn() * cells.length);
  return cells[index];
}

export function queueDirection(state, nextDirection) {
  if (!DIRECTIONS[nextDirection]) {
    return state;
  }

  if (isOppositeDirection(state.direction, nextDirection)) {
    return state;
  }

  return {
    ...state,
    pendingDirection: nextDirection,
    status: state.status === "idle" ? "running" : state.status
  };
}

export function togglePause(state) {
  if (state.status === "game-over") {
    return state;
  }

  return {
    ...state,
    status: state.status === "paused" ? "running" : "paused"
  };
}

export function stepGame(state, randomFn = Math.random) {
  if (state.status !== "running") {
    return state;
  }

  const direction = state.pendingDirection;
  const vector = DIRECTIONS[direction];
  const head = state.snake[0];
  const nextHead = { x: head.x + vector.x, y: head.y + vector.y };

  if (isOutOfBounds(nextHead, state.gridSize)) {
    return {
      ...state,
      direction,
      status: "game-over"
    };
  }

  const isEating = sameCell(nextHead, state.food);
  const nextSnake = [nextHead, ...state.snake];

  if (!isEating) {
    nextSnake.pop();
  }

  if (hasSelfCollision(nextSnake)) {
    return {
      ...state,
      direction,
      status: "game-over"
    };
  }

  const nextFood = isEating ? placeFood(nextSnake, state.gridSize, randomFn) : state.food;

  return {
    ...state,
    snake: nextSnake,
    direction,
    pendingDirection: direction,
    food: nextFood,
    score: state.score + (isEating ? 1 : 0),
    status: nextFood ? "running" : "won"
  };
}

export function isOppositeDirection(current, next) {
  if (!DIRECTIONS[current] || !DIRECTIONS[next]) {
    return false;
  }

  const currentVector = DIRECTIONS[current];
  const nextVector = DIRECTIONS[next];
  return currentVector.x + nextVector.x === 0 && currentVector.y + nextVector.y === 0;
}

export function hasSelfCollision(snake) {
  const seen = new Set();

  for (const segment of snake) {
    const key = toKey(segment);
    if (seen.has(key)) {
      return true;
    }
    seen.add(key);
  }

  return false;
}

export function isOutOfBounds(cell, gridSize) {
  return cell.x < 0 || cell.y < 0 || cell.x >= gridSize || cell.y >= gridSize;
}

export function sameCell(a, b) {
  return Boolean(a && b) && a.x === b.x && a.y === b.y;
}

function toKey(cell) {
  return `${cell.x},${cell.y}`;
}

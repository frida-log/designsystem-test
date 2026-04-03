import test from "node:test";
import assert from "node:assert/strict";

import {
  createInitialState,
  hasSelfCollision,
  isOutOfBounds,
  placeFood,
  queueDirection,
  stepGame
} from "../src/snake-logic.js";

test("queueDirection starts the game and rejects instant reversal", () => {
  const initial = createInitialState({
    direction: "right",
    pendingDirection: "right",
    food: { x: 0, y: 0 }
  });

  const started = queueDirection(initial, "up");
  assert.equal(started.pendingDirection, "up");
  assert.equal(started.status, "running");

  const rejected = queueDirection(started, "left");
  assert.equal(rejected.pendingDirection, "up");
});

test("stepGame moves snake forward without growing", () => {
  const state = {
    gridSize: 8,
    snake: [
      { x: 3, y: 3 },
      { x: 2, y: 3 },
      { x: 1, y: 3 }
    ],
    direction: "right",
    pendingDirection: "right",
    food: { x: 0, y: 0 },
    score: 0,
    status: "running"
  };

  const next = stepGame(state);

  assert.deepEqual(next.snake, [
    { x: 4, y: 3 },
    { x: 3, y: 3 },
    { x: 2, y: 3 }
  ]);
  assert.equal(next.score, 0);
  assert.equal(next.status, "running");
});

test("stepGame grows snake and increments score when food is eaten", () => {
  const state = {
    gridSize: 8,
    snake: [
      { x: 3, y: 3 },
      { x: 2, y: 3 },
      { x: 1, y: 3 }
    ],
    direction: "right",
    pendingDirection: "right",
    food: { x: 4, y: 3 },
    score: 0,
    status: "running"
  };

  const next = stepGame(state, () => 0);

  assert.equal(next.snake.length, 4);
  assert.equal(next.score, 1);
  assert.notDeepEqual(next.food, state.food);
});

test("stepGame ends game on wall collision", () => {
  const state = {
    gridSize: 4,
    snake: [
      { x: 3, y: 1 },
      { x: 2, y: 1 },
      { x: 1, y: 1 }
    ],
    direction: "right",
    pendingDirection: "right",
    food: { x: 0, y: 0 },
    score: 0,
    status: "running"
  };

  const next = stepGame(state);
  assert.equal(next.status, "game-over");
});

test("stepGame ends game on self collision", () => {
  const state = {
    gridSize: 5,
    snake: [
      { x: 2, y: 2 },
      { x: 2, y: 3 },
      { x: 1, y: 3 },
      { x: 1, y: 2 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 3, y: 1 },
      { x: 3, y: 2 },
      { x: 3, y: 3 }
    ],
    direction: "down",
    pendingDirection: "left",
    food: { x: 0, y: 0 },
    score: 0,
    status: "running"
  };

  const next = stepGame(state);
  assert.equal(next.status, "game-over");
});

test("placeFood avoids occupied cells", () => {
  const snake = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 0, y: 1 }
  ];

  const food = placeFood(snake, 2, () => 0);
  assert.deepEqual(food, { x: 1, y: 1 });
});

test("helpers report collisions correctly", () => {
  assert.equal(isOutOfBounds({ x: -1, y: 0 }, 4), true);
  assert.equal(
    hasSelfCollision([
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 0, y: 0 }
    ]),
    true
  );
});

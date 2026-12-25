"use client";

import { useEffect, useRef, useState } from "react";

const GRID_SIZE = 20;
const START_SNAKE = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
];

function samePosition(a, b) {
  return a.x === b.x && a.y === b.y;
}

function makeFood(snake) {
  const openCells = [];

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      if (!snake.some((segment) => segment.x === x && segment.y === y)) {
        openCells.push({ x, y });
      }
    }
  }

  return openCells[Math.floor(Math.random() * openCells.length)] ?? null;
}

export default function Home() {
  const [snake, setSnake] = useState(START_SNAKE);
  const [food, setFood] = useState({ x: 15, y: 10 });
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState("idle");

  const snakeRef = useRef(START_SNAKE);
  const foodRef = useRef({ x: 15, y: 10 });
  const directionRef = useRef({ x: 1, y: 0 });
  const nextDirectionRef = useRef({ x: 1, y: 0 });
  const statusRef = useRef("idle");

  function setGameStatus(nextStatus) {
    statusRef.current = nextStatus;
    setStatus(nextStatus);
  }

  function startGame() {
    const initialSnake = START_SNAKE.map((segment) => ({ ...segment }));
    const initialFood = makeFood(initialSnake);
    snakeRef.current = initialSnake;
    foodRef.current = initialFood;
    directionRef.current = { x: 1, y: 0 };
    nextDirectionRef.current = { x: 1, y: 0 };
    setSnake(initialSnake);
    setFood(initialFood);
    setScore(0);
    setGameStatus("playing");
  }

  function togglePause() {
    if (statusRef.current === "playing") {
      setGameStatus("paused");
    } else if (statusRef.current === "paused") {
      setGameStatus("playing");
    }
  }

  useEffect(() => {
    function onKeyDown(event) {
      const directions = {
        ArrowUp: { x: 0, y: -1 },
        w: { x: 0, y: -1 },
        W: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        s: { x: 0, y: 1 },
        S: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        a: { x: -1, y: 0 },
        A: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
        d: { x: 1, y: 0 },
        D: { x: 1, y: 0 },
      };

      if (directions[event.key]) {
        event.preventDefault();
        const next = directions[event.key];
        const current = directionRef.current;
        if (next.x !== -current.x || next.y !== -current.y) {
          nextDirectionRef.current = next;
        }
      }

      if (event.code === "Space") {
        event.preventDefault();
        if (statusRef.current === "idle" || statusRef.current === "gameover") {
          startGame();
        } else {
          togglePause();
        }
      }

      if (event.key === "Enter" && statusRef.current === "gameover") {
        startGame();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (status !== "playing") return undefined;

    const timer = window.setInterval(() => {
      directionRef.current = nextDirectionRef.current;
      const currentSnake = snakeRef.current;
      const currentDirection = directionRef.current;
      const head = currentSnake[0];
      const nextHead = {
        x: head.x + currentDirection.x,
        y: head.y + currentDirection.y,
      };

      const hitWall =
        nextHead.x < 0 ||
        nextHead.x >= GRID_SIZE ||
        nextHead.y < 0 ||
        nextHead.y >= GRID_SIZE;
      const ateFood = foodRef.current && samePosition(nextHead, foodRef.current);
      const bodyToCheck = ateFood ? currentSnake : currentSnake.slice(0, -1);
      const hitSelf = bodyToCheck.some((segment) =>
        samePosition(segment, nextHead),
      );

      if (hitWall || hitSelf) {
        setGameStatus("gameover");
        return;
      }

      const nextSnake = [nextHead, ...currentSnake];

      if (ateFood) {
        snakeRef.current = nextSnake;
        setSnake(nextSnake);
        const nextFood = makeFood(nextSnake);
        foodRef.current = nextFood;
        setFood(nextFood);
        setScore((currentScore) => currentScore + 1);
      } else {
        nextSnake.pop();
        snakeRef.current = nextSnake;
        setSnake(nextSnake);
      }
    }, 110);

    return () => window.clearInterval(timer);
  }, [status]);

  const cells = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => {
    const position = { x: index % GRID_SIZE, y: Math.floor(index / GRID_SIZE) };
    const snakeIndex = snake.findIndex((segment) => samePosition(segment, position));
    const isFood = food && samePosition(food, position);

    return (
      <div
        className={[
          "cell",
          snakeIndex >= 0 ? "snake" : "",
          snakeIndex === 0 ? "snake-head" : "",
          isFood ? "food" : "",
        ].join(" ")}
        key={`${position.x}-${position.y}`}
      />
    );
  });

  return (
    <main className="game-page">
      <section className="game-shell" aria-label="Snake game">
        <header className="game-header">
          <div>
            <p className="eyebrow">Classic arcade</p>
            <h1>Snake</h1>
          </div>
          <div className="score" aria-label={`Score: ${score}`}>
            <span>Score</span>
            <strong>{String(score).padStart(2, "0")}</strong>
          </div>
        </header>

        <div className="board-wrap">
          <div
            className="board"
            role="grid"
            aria-label="Snake board"
            style={{ "--grid-size": GRID_SIZE }}
          >
            {cells}
          </div>

          {status !== "playing" && (
            <div className="game-overlay">
              <div className="overlay-card">
                {status === "idle" && (
                  <>
                    <p>Ready?</p>
                    <h2>Start the chase</h2>
                  </>
                )}
                {status === "paused" && (
                  <>
                    <p>Game paused</p>
                    <h2>Catch your breath</h2>
                  </>
                )}
                {status === "gameover" && (
                  <>
                    <p>Game over</p>
                    <h2>Score: {score}</h2>
                  </>
                )}
                <button type="button" onClick={startGame}>
                  {status === "gameover" ? "Restart" : "Start"}
                </button>
                {status === "paused" && (
                  <button type="button" className="secondary" onClick={togglePause}>
                    Resume
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        <footer className="controls">
          <span>Move</span>
          <div className="key-group" aria-label="Arrow keys">
            <kbd>W</kbd>
            <div>
              <kbd>A</kbd>
              <kbd>S</kbd>
              <kbd>D</kbd>
            </div>
          </div>
          <button type="button" className="pause-button" onClick={togglePause}>
            {status === "paused" ? "Resume" : "Pause"}
          </button>
        </footer>
      </section>
    </main>
  );
}

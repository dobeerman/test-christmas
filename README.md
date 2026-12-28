# Snake

A polished, browser-based take on the classic Snake arcade game, built with Next.js and React.

![Snake game screenshot](docs/snake-game.svg)

## Features

- A 20 x 20 grid with smooth keyboard controls
- Randomized food placement
- Live score tracking
- Idle, playing, paused, and game-over states
- Restart and pause controls
- Responsive layout for desktop and smaller screens

## How to play

Guide the snake around the 20 x 20 board and eat the red food to grow. Each piece of food increases your score by one.

- Avoid the walls.
- Avoid colliding with the snake's own body.
- The game ends on a wall or self collision.
- Use **Pause** or **Space** to pause and resume.

## Controls

| Action | Keys |
| --- | --- |
| Move up | `W` or `ArrowUp` |
| Move left | `A` or `ArrowLeft` |
| Move down | `S` or `ArrowDown` |
| Move right | `D` or `ArrowRight` |
| Start or pause | `Space` |
| Restart after game over | `Enter` or `Restart` button |

The page also includes on-screen **Start**, **Restart**, **Pause**, and **Resume** buttons.

## Getting started

### Prerequisites

- Node.js 18.17 or newer
- pnpm (recommended), npm, or Yarn

### Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

You can also use the npm equivalents:

```bash
npm install
npm run dev
```

## Production build

Create and serve an optimized production build:

```bash
pnpm build
pnpm start
```

The Next.js scripts exposed by the project are:

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |

## Project structure

```text
app/
  globals.css  # Game layout and visual styles
  layout.js    # Root layout and page metadata
  page.js      # Snake state, controls, and board
docs/
  snake-game.svg # README game screenshot
```

## Technology

- [Next.js 14](https://nextjs.org/)
- [React 18](https://react.dev/)
- CSS Grid and CSS custom properties
- The browser's `setInterval` and keyboard event APIs

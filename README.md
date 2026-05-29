# Flappy Bird

Flappy Bird is a browser arcade game built with TypeScript, Vite, and HTML5 Canvas. The player controls a bird, flies through moving pipes, earns points, and keeps a best score in `localStorage`.

## UI Preview

![Flappy Bird UI preview](./docs/ui-preview.svg)

## Tech Stack

- Vite
- TypeScript
- HTML5 Canvas
- HTML
- CSS
- Vitest

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/Tesayaa/magame.git
cd magame
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

## Available Scripts

- `npm run dev` starts the local development server
- `npm run build` creates a production build
- `npm test` runs unit tests
- `npm run format:check` checks code formatting

## Project Status

The project is ready for local review and academic Git workflow preparation.

## Notes

- The repository keeps build artifacts out of version control through `.gitignore`.
- Unit tests cover collision detection, pipe generation, scoring, and game-state updates.

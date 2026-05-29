import { MAX_DELTA_TIME, WORLD_HEIGHT, WORLD_WIDTH } from './constants.ts'
import { renderGame } from './renderer.ts'
import { createInitialState, flapBird, updateGameState } from './state.ts'
import { readBestScore, saveBestScore } from './storage.ts'
import type { GameState } from './types.ts'

export function createFlappyBirdApp(root: HTMLElement): void {
  root.innerHTML = `
    <main class="game-shell" aria-label="Flappy Bird game">
      <section class="game-stage">
        <canvas class="game-canvas" width="${WORLD_WIDTH}" height="${WORLD_HEIGHT}" aria-label="Flappy Bird canvas"></canvas>
      </section>
      <section class="game-panel" aria-label="Game information">
        <h1>Flappy Bird</h1>
        <p class="game-copy">Keep the bird in the air, slip through the pipes, and protect your best score.</p>
        <div class="score-row">
          <span>Space / click / tap</span>
          <strong>Fly</strong>
        </div>
        <div class="score-row">
          <span>Stored record</span>
          <strong data-best-score>0</strong>
        </div>
      </section>
    </main>
  `

  const canvasElement = root.querySelector<HTMLCanvasElement>('.game-canvas')
  const bestScoreNode = root.querySelector<HTMLElement>('[data-best-score]')
  const renderingContext = canvasElement?.getContext('2d')

  if (!canvasElement || !renderingContext || !bestScoreNode) {
    throw new Error('Failed to initialize game UI')
  }

  const canvas = canvasElement
  const context = renderingContext
  const bestScoreElement = bestScoreNode

  let state: GameState = createInitialState(
    { width: WORLD_WIDTH, height: WORLD_HEIGHT },
    readBestScore(),
  )
  let lastFrameTime = performance.now()

  function syncBestScore(): void {
    bestScoreElement.textContent = String(state.bestScore)
    saveBestScore(state.bestScore)
  }

  function flap(): void {
    state = flapBird(state)
    syncBestScore()
  }

  function resizeCanvas(): void {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = WORLD_WIDTH * pixelRatio
    canvas.height = WORLD_HEIGHT * pixelRatio
    canvas.style.aspectRatio = `${WORLD_WIDTH} / ${WORLD_HEIGHT}`
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
  }

  function tick(frameTime: number): void {
    const deltaTime = Math.min((frameTime - lastFrameTime) / 1000, MAX_DELTA_TIME)
    lastFrameTime = frameTime
    state = updateGameState(state, deltaTime)
    syncBestScore()
    renderGame(context, state)
    requestAnimationFrame(tick)
  }

  window.addEventListener('resize', resizeCanvas)
  window.addEventListener('keydown', (event) => {
    if (event.code === 'Space' || event.code === 'ArrowUp') {
      event.preventDefault()
      flap()
    }
  })
  canvas.addEventListener('pointerdown', flap)

  resizeCanvas()
  syncBestScore()
  renderGame(context, state)
  requestAnimationFrame(tick)
}

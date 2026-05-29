import { GROUND_HEIGHT } from './constants.ts'
import { getPipeRects } from './pipes.ts'
import type { GameState } from './types.ts'

export function renderGame(context: CanvasRenderingContext2D, state: GameState): void {
  const { width, height } = state.dimensions

  context.clearRect(0, 0, width, height)
  drawSky(context, width, height)
  drawSun(context, width)
  drawClouds(context, state.elapsed, width)
  drawPipes(context, state)
  drawGround(context, state)
  drawBird(context, state)
  drawHud(context, state)
}

function drawSky(context: CanvasRenderingContext2D, width: number, height: number): void {
  const gradient = context.createLinearGradient(0, 0, 0, height)
  gradient.addColorStop(0, '#85d7ff')
  gradient.addColorStop(0.65, '#d7f5ff')
  gradient.addColorStop(1, '#fff8de')
  context.fillStyle = gradient
  context.fillRect(0, 0, width, height)
}

function drawSun(context: CanvasRenderingContext2D, width: number): void {
  context.fillStyle = '#ffe071'
  context.beginPath()
  context.arc(width - 74, 72, 34, 0, Math.PI * 2)
  context.fill()
}

function drawClouds(context: CanvasRenderingContext2D, elapsed: number, width: number): void {
  context.fillStyle = 'rgba(255, 255, 255, 0.72)'

  for (let index = 0; index < 4; index += 1) {
    const x = ((index * 144 - ((elapsed * 14) % 144) + width) % (width + 120)) - 60
    const y = 88 + index * 42

    context.beginPath()
    context.ellipse(x, y, 38, 16, 0, 0, Math.PI * 2)
    context.ellipse(x + 34, y + 4, 30, 13, 0, 0, Math.PI * 2)
    context.ellipse(x - 28, y + 5, 28, 12, 0, 0, Math.PI * 2)
    context.fill()
  }
}

function drawPipes(context: CanvasRenderingContext2D, state: GameState): void {
  for (const pipe of state.pipes) {
    const rects = getPipeRects(pipe, state.dimensions)

    for (const rect of rects) {
      const gradient = context.createLinearGradient(rect.x, rect.y, rect.x + rect.width, rect.y)
      gradient.addColorStop(0, '#1b8a5a')
      gradient.addColorStop(0.5, '#2ecc71')
      gradient.addColorStop(1, '#116a45')
      context.fillStyle = gradient
      context.fillRect(rect.x, rect.y, rect.width, rect.height)

      context.fillStyle = '#0d5638'
      context.fillRect(rect.x - 4, rect.y + rect.height - 16, rect.width + 8, 16)
    }
  }
}

function drawGround(context: CanvasRenderingContext2D, state: GameState): void {
  const { width, height } = state.dimensions
  const groundY = height - GROUND_HEIGHT

  context.fillStyle = '#f4c95d'
  context.fillRect(0, groundY, width, GROUND_HEIGHT)

  context.fillStyle = '#d9a441'
  for (let x = -60 + ((state.elapsed * 84) % 60); x < width + 60; x += 60) {
    context.fillRect(x, groundY + 18, 34, 8)
  }
}

function drawBird(context: CanvasRenderingContext2D, state: GameState): void {
  const { bird } = state
  const rotation = Math.max(-0.45, Math.min(0.7, bird.velocityY / 700))

  context.save()
  context.translate(bird.x, bird.y)
  context.rotate(rotation)

  context.fillStyle = '#ffcf4a'
  context.beginPath()
  context.ellipse(0, 0, bird.radius + 4, bird.radius, 0, 0, Math.PI * 2)
  context.fill()

  context.fillStyle = '#f39c12'
  context.beginPath()
  context.ellipse(-7, 4, 12, 8, -0.3, 0, Math.PI * 2)
  context.fill()

  context.fillStyle = '#fff'
  context.beginPath()
  context.arc(8, -7, 6, 0, Math.PI * 2)
  context.fill()

  context.fillStyle = '#1b2430'
  context.beginPath()
  context.arc(10, -7, 2.5, 0, Math.PI * 2)
  context.fill()

  context.fillStyle = '#ff7b54'
  context.beginPath()
  context.moveTo(17, 0)
  context.lineTo(34, 5)
  context.lineTo(17, 10)
  context.closePath()
  context.fill()
  context.restore()
}

function drawHud(context: CanvasRenderingContext2D, state: GameState): void {
  const { width, height } = state.dimensions

  context.fillStyle = '#17324d'
  context.font = '700 54px "Trebuchet MS", sans-serif'
  context.textAlign = 'center'
  context.fillText(String(state.score), width / 2, 86)

  context.font = '700 15px "Trebuchet MS", sans-serif'
  context.textAlign = 'left'
  context.fillText(`BEST ${state.bestScore}`, 22, 34)

  if (state.status === 'ready' || state.status === 'game-over') {
    drawOverlay(context, state, width, height)
  }
}

function drawOverlay(
  context: CanvasRenderingContext2D,
  state: GameState,
  width: number,
  height: number,
): void {
  context.fillStyle = 'rgba(255, 255, 255, 0.76)'
  roundRect(context, 42, height * 0.35, width - 84, 170, 22)
  context.fill()

  context.fillStyle = '#17324d'
  context.textAlign = 'center'
  context.font = '800 30px "Trebuchet MS", sans-serif'
  context.fillText(
    state.status === 'game-over' ? 'Game Over' : 'Flappy Bird',
    width / 2,
    height * 0.35 + 54,
  )

  context.font = '600 16px "Trebuchet MS", sans-serif'
  context.fillText(
    state.status === 'game-over' ? 'Press Space or tap to retry' : 'Press Space or tap to fly',
    width / 2,
    height * 0.35 + 98,
  )

  context.font = '600 14px "Trebuchet MS", sans-serif'
  context.fillStyle = '#45627d'
  context.fillText('Avoid pipes and beat your best score', width / 2, height * 0.35 + 132)
}

function roundRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  context.beginPath()
  context.moveTo(x + radius, y)
  context.lineTo(x + width - radius, y)
  context.quadraticCurveTo(x + width, y, x + width, y + radius)
  context.lineTo(x + width, y + height - radius)
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  context.lineTo(x + radius, y + height)
  context.quadraticCurveTo(x, y + height, x, y + height - radius)
  context.lineTo(x, y + radius)
  context.quadraticCurveTo(x, y, x + radius, y)
  context.closePath()
}

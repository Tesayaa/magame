import { GROUND_HEIGHT } from './constants.ts'
import { getPipeRects } from './pipes.ts'
import type { Bird, Dimensions, Pipe, Rect } from './types.ts'

export function circleIntersectsRect(bird: Bird, rect: Rect): boolean {
  const closestX = Math.max(rect.x, Math.min(bird.x, rect.x + rect.width))
  const closestY = Math.max(rect.y, Math.min(bird.y, rect.y + rect.height))
  const distanceX = bird.x - closestX
  const distanceY = bird.y - closestY

  return distanceX * distanceX + distanceY * distanceY <= bird.radius * bird.radius
}

export function hasPipeCollision(bird: Bird, pipes: Pipe[], dimensions: Dimensions): boolean {
  return pipes.some((pipe) =>
    getPipeRects(pipe, dimensions).some((rect) => circleIntersectsRect(bird, rect)),
  )
}

export function isBirdOutOfBounds(bird: Bird, dimensions: Dimensions): boolean {
  return bird.y - bird.radius <= 0 || bird.y + bird.radius >= dimensions.height - GROUND_HEIGHT
}

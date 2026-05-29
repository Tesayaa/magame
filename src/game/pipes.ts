import { GROUND_HEIGHT, PIPE_GAP, PIPE_WIDTH, WORLD_HEIGHT, WORLD_WIDTH } from './constants.ts'
import { randomBetween } from './math.ts'
import type { Dimensions, Pipe, Rect } from './types.ts'

const MIN_PIPE_MARGIN = 78

export function createPipe(id: number, dimensions: Dimensions, random = Math.random): Pipe {
  const playableHeight = dimensions.height - GROUND_HEIGHT
  const minGapY = MIN_PIPE_MARGIN + PIPE_GAP / 2
  const maxGapY = playableHeight - MIN_PIPE_MARGIN - PIPE_GAP / 2

  return {
    id,
    x: dimensions.width + 24,
    width: PIPE_WIDTH,
    gapY: randomBetween(minGapY, maxGapY, random),
    gapHeight: PIPE_GAP,
    scored: false,
  }
}

export function getPipeRects(pipe: Pipe, dimensions: Dimensions): [Rect, Rect] {
  const topHeight = pipe.gapY - pipe.gapHeight / 2
  const bottomY = pipe.gapY + pipe.gapHeight / 2

  return [
    {
      x: pipe.x,
      y: 0,
      width: pipe.width,
      height: topHeight,
    },
    {
      x: pipe.x,
      y: bottomY,
      width: pipe.width,
      height: dimensions.height - GROUND_HEIGHT - bottomY,
    },
  ]
}

export function hasPipeLeftScreen(pipe: Pipe): boolean {
  return pipe.x + pipe.width < 0
}

export function getDefaultDimensions(): Dimensions {
  return {
    width: WORLD_WIDTH,
    height: WORLD_HEIGHT,
  }
}

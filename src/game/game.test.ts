import { describe, expect, it } from 'vitest'

import { BIRD_X, PIPE_WIDTH, WORLD_HEIGHT, WORLD_WIDTH } from './constants.ts'
import { circleIntersectsRect, hasPipeCollision, isBirdOutOfBounds } from './collision.ts'
import { createPipe, getDefaultDimensions } from './pipes.ts'
import { createInitialState, scorePassedPipes, updateGameState } from './state.ts'
import type { Bird, Pipe } from './types.ts'

describe('game logic', () => {
  it('detects circle and rectangle collisions', () => {
    const bird: Bird = { x: 40, y: 40, radius: 12, velocityY: 0 }

    expect(circleIntersectsRect(bird, { x: 48, y: 35, width: 30, height: 30 })).toBe(true)
    expect(circleIntersectsRect(bird, { x: 80, y: 80, width: 30, height: 30 })).toBe(false)
  })

  it('creates pipes with a deterministic gap position', () => {
    const pipe = createPipe(7, getDefaultDimensions(), () => 0.5)

    expect(pipe.id).toBe(7)
    expect(pipe.x).toBe(WORLD_WIDTH + 24)
    expect(pipe.width).toBe(PIPE_WIDTH)
    expect(pipe.gapY).toBeGreaterThan(0)
    expect(pipe.gapY).toBeLessThan(WORLD_HEIGHT)
  })

  it('adds score once when the bird passes a pipe', () => {
    const pipe: Pipe = {
      id: 1,
      x: BIRD_X - PIPE_WIDTH - 1,
      width: PIPE_WIDTH,
      gapY: 240,
      gapHeight: 160,
      scored: false,
    }

    const result = scorePassedPipes([pipe], BIRD_X)
    const secondPass = scorePassedPipes(result.pipes, BIRD_X)

    expect(result.scoreIncrease).toBe(1)
    expect(result.pipes[0]?.scored).toBe(true)
    expect(secondPass.scoreIncrease).toBe(0)
  })

  it('detects pipe and boundary crashes', () => {
    const dimensions = getDefaultDimensions()
    const bird: Bird = { x: 120, y: 30, radius: 18, velocityY: 0 }
    const pipe: Pipe = {
      id: 1,
      x: 100,
      width: PIPE_WIDTH,
      gapY: 320,
      gapHeight: 140,
      scored: false,
    }

    expect(isBirdOutOfBounds({ ...bird, y: 10 }, dimensions)).toBe(true)
    expect(hasPipeCollision(bird, [pipe], dimensions)).toBe(true)
  })

  it('moves the game forward while playing', () => {
    const readyState = createInitialState(getDefaultDimensions(), 3)
    const playingState = { ...readyState, status: 'playing' as const }
    const updatedState = updateGameState(playingState, 0.2, () => 0.5)

    expect(updatedState.elapsed).toBeCloseTo(0.2)
    expect(updatedState.bird.y).toBeGreaterThan(playingState.bird.y)
    expect(updatedState.bestScore).toBeGreaterThanOrEqual(3)
  })
})

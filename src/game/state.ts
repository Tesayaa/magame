import {
  BIRD_RADIUS,
  BIRD_X,
  FLAP_VELOCITY,
  GRAVITY,
  PIPE_INTERVAL,
  PIPE_SPEED,
} from './constants.ts'
import { hasPipeCollision, isBirdOutOfBounds } from './collision.ts'
import { createPipe, getDefaultDimensions, hasPipeLeftScreen } from './pipes.ts'
import type { Dimensions, GameState, Pipe } from './types.ts'

export function createInitialState(
  dimensions: Dimensions = getDefaultDimensions(),
  bestScore = 0,
): GameState {
  return {
    status: 'ready',
    bird: {
      x: BIRD_X,
      y: dimensions.height * 0.44,
      radius: BIRD_RADIUS,
      velocityY: 0,
    },
    pipes: [],
    score: 0,
    bestScore,
    nextPipeId: 1,
    pipeSpawnTimer: 0,
    elapsed: 0,
    dimensions,
  }
}

export function startGame(state: GameState): GameState {
  return {
    ...state,
    status: 'playing',
    bird: {
      ...state.bird,
      velocityY: FLAP_VELOCITY,
    },
  }
}

export function flapBird(state: GameState): GameState {
  if (state.status === 'ready') {
    return startGame(state)
  }

  if (state.status === 'game-over') {
    return createInitialState(state.dimensions, state.bestScore)
  }

  return {
    ...state,
    bird: {
      ...state.bird,
      velocityY: FLAP_VELOCITY,
    },
  }
}

export function updateGameState(
  state: GameState,
  deltaTime: number,
  random = Math.random,
): GameState {
  if (state.status !== 'playing') {
    return {
      ...state,
      elapsed: state.elapsed + deltaTime,
    }
  }

  const velocityY = state.bird.velocityY + GRAVITY * deltaTime
  const bird = {
    ...state.bird,
    velocityY,
    y: state.bird.y + velocityY * deltaTime,
  }

  const movedPipes = state.pipes
    .map((pipe) => ({
      ...pipe,
      x: pipe.x - PIPE_SPEED * deltaTime,
    }))
    .filter((pipe) => !hasPipeLeftScreen(pipe))

  const pipeSpawnTimer = state.pipeSpawnTimer + deltaTime
  const shouldSpawnPipe = pipeSpawnTimer >= PIPE_INTERVAL
  const pipes = shouldSpawnPipe
    ? [...movedPipes, createPipe(state.nextPipeId, state.dimensions, random)]
    : movedPipes

  const { pipes: scoredPipes, scoreIncrease } = scorePassedPipes(pipes, bird.x)
  const score = state.score + scoreIncrease
  const hasCrashed =
    isBirdOutOfBounds(bird, state.dimensions) ||
    hasPipeCollision(bird, scoredPipes, state.dimensions)
  const bestScore = Math.max(state.bestScore, score)

  return {
    ...state,
    status: hasCrashed ? 'game-over' : 'playing',
    bird,
    pipes: scoredPipes,
    score,
    bestScore,
    nextPipeId: shouldSpawnPipe ? state.nextPipeId + 1 : state.nextPipeId,
    pipeSpawnTimer: shouldSpawnPipe ? 0 : pipeSpawnTimer,
    elapsed: state.elapsed + deltaTime,
  }
}

export function scorePassedPipes(
  pipes: Pipe[],
  birdX: number,
): { pipes: Pipe[]; scoreIncrease: number } {
  let scoreIncrease = 0

  const updatedPipes = pipes.map((pipe) => {
    if (!pipe.scored && pipe.x + pipe.width < birdX) {
      scoreIncrease += 1
      return {
        ...pipe,
        scored: true,
      }
    }

    return pipe
  })

  return {
    pipes: updatedPipes,
    scoreIncrease,
  }
}

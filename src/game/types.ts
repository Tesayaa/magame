export type GameStatus = 'ready' | 'playing' | 'game-over'

export type Dimensions = {
  width: number
  height: number
}

export type Bird = {
  x: number
  y: number
  radius: number
  velocityY: number
}

export type Pipe = {
  id: number
  x: number
  width: number
  gapY: number
  gapHeight: number
  scored: boolean
}

export type Rect = {
  x: number
  y: number
  width: number
  height: number
}

export type GameState = {
  status: GameStatus
  bird: Bird
  pipes: Pipe[]
  score: number
  bestScore: number
  nextPipeId: number
  pipeSpawnTimer: number
  elapsed: number
  dimensions: Dimensions
}

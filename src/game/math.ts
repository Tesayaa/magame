export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

export function randomBetween(min: number, max: number, random = Math.random): number {
  return min + (max - min) * random()
}

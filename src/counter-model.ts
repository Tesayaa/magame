export const DEFAULT_COUNTER = 0

export function formatCounterLabel(count: number): string {
  return `Count is ${count}`
}

export function incrementCounter(count: number): number {
  return count + 1
}

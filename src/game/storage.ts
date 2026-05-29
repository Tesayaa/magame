import { STORAGE_KEY } from './constants.ts'

export function readBestScore(storage: Storage = localStorage): number {
  const value = Number(storage.getItem(STORAGE_KEY))

  return Number.isFinite(value) && value > 0 ? value : 0
}

export function saveBestScore(score: number, storage: Storage = localStorage): void {
  storage.setItem(STORAGE_KEY, String(Math.max(0, Math.floor(score))))
}

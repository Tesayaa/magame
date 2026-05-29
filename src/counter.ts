import {
  DEFAULT_COUNTER,
  formatCounterLabel,
  incrementCounter,
} from './counter-model.ts'

export function setupCounter(element: HTMLButtonElement) {
  let counter = DEFAULT_COUNTER
  const setCounter = (count: number) => {
    counter = count
    element.innerHTML = formatCounterLabel(counter)
  }
  element.addEventListener('click', () => setCounter(incrementCounter(counter)))
  setCounter(DEFAULT_COUNTER)
}

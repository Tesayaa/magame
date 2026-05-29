import './style.css'
import { createFlappyBirdApp } from './game/app.ts'

const root = document.querySelector<HTMLElement>('#app')

if (!root) {
  throw new Error('App root element was not found')
}

createFlappyBirdApp(root)

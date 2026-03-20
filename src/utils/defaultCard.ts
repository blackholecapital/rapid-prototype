import type { Card, CardId } from '../types'

const SPAWNS = [
  { x: 72, y: 72 },
  { x: 320, y: 120 },
  { x: 568, y: 168 },
  { x: 160, y: 360 },
  { x: 440, y: 420 },
  { x: 760, y: 260 },
] as const

export const createDefaultCard = (id: CardId): Card => ({
  id,
  x: SPAWNS[id - 1].x,
  y: SPAWNS[id - 1].y,
  w: 320,
  h: 220,
  locked: false,
})

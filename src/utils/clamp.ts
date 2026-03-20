import type { CardRect } from '../types'

export const CANVAS_WIDTH = 1440
export const CANVAS_HEIGHT = 900

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max)

export const clampCardRect = (rect: CardRect): CardRect => {
  const w = clamp(rect.w, 160, CANVAS_WIDTH)
  const h = clamp(rect.h, 120, CANVAS_HEIGHT)
  const x = clamp(rect.x, 0, CANVAS_WIDTH - w)
  const y = clamp(rect.y, 0, CANVAS_HEIGHT - h)

  return { x, y, w, h }
}

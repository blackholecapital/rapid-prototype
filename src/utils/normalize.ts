import { CANVAS_HEIGHT, CANVAS_WIDTH } from './clamp'

export const normalize = (value: number, max: number) =>
  Number((value / max).toFixed(4))

export const normalizeRect = (rect: { x: number; y: number; w: number; h: number }) => ({
  x: normalize(rect.x, CANVAS_WIDTH),
  y: normalize(rect.y, CANVAS_HEIGHT),
  w: normalize(rect.w, CANVAS_WIDTH),
  h: normalize(rect.h, CANVAS_HEIGHT),
})

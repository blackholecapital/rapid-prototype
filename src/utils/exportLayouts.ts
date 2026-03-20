import type { PageLayout } from '../types'
import { normalizeRect } from './normalize'

export const exportLayouts = (pages: PageLayout[]) =>
  JSON.stringify(
    pages.map((page) => ({
      name: page.name,
      cards: page.cards.map((card) => ({
        id: card.id,
        ...normalizeRect(card),
      })),
    })),
    null,
    2,
  )

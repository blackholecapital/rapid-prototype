export type CardId = 1 | 2 | 3 | 4 | 5 | 6

export type CardRect = {
  x: number
  y: number
  w: number
  h: number
}

export type Card = CardRect & {
  id: CardId
  locked: boolean
}

export type PageLayout = {
  name: string
  cards: Array<{
    id: CardId
    x: number
    y: number
    w: number
    h: number
  }>
}

export type BuilderState = {
  pageName: string
  cards: Card[]
  selectedCardId: CardId | null
  pageLocked: boolean
  savedPages: PageLayout[]
}

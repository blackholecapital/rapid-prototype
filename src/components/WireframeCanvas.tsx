import type { Card, CardId } from '../types'
import { WireframeCard } from './WireframeCard'

type WireframeCanvasProps = {
  cards: Card[]
  selectedCardId: CardId | null
  pageLocked: boolean
  onSelectCard: (cardId: CardId) => void
  onMoveCard: (cardId: CardId, x: number, y: number) => void
}

export const WireframeCanvas = ({
  cards,
  selectedCardId,
  pageLocked,
  onSelectCard,
  onMoveCard,
}: WireframeCanvasProps) => (
  <div className="canvas-frame">
    <div className="canvas-grid" />
    {cards.map((card) => (
      <WireframeCard
        key={card.id}
        card={card}
        selected={card.id === selectedCardId}
        disabled={pageLocked}
        onSelect={() => onSelectCard(card.id)}
        onMove={(x, y) => onMoveCard(card.id, x, y)}
      />
    ))}
  </div>
)

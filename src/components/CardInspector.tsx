import type { ChangeEvent } from 'react'
import type { Card } from '../types'
import { CANVAS_HEIGHT, CANVAS_WIDTH } from '../utils/clamp'

type CardInspectorProps = {
  card: Card | null
  onResize: (updates: Pick<Card, 'w' | 'h'>) => void
  onToggleLock: () => void
}

export const CardInspector = ({ card, onResize, onToggleLock }: CardInspectorProps) => {
  if (!card) {
    return <section className="inspector empty-state">Select a card to edit it.</section>
  }

  return (
    <section className="inspector">
      <div className="panel-heading">
        <h2>Card {card.id}</h2>
        <button onClick={onToggleLock}>{card.locked ? 'Unlock Card' : 'Lock Card'}</button>
      </div>
      <label className="field-group">
        <span>Width</span>
        <input
          type="range"
          min={160}
          max={CANVAS_WIDTH - card.x}
          value={card.w}
          onChange={(event: ChangeEvent<HTMLInputElement>) => onResize({ w: Number(event.target.value), h: card.h })}
        />
      </label>
      <label className="field-group">
        <span>Height</span>
        <input
          type="range"
          min={120}
          max={CANVAS_HEIGHT - card.y}
          value={card.h}
          onChange={(event: ChangeEvent<HTMLInputElement>) => onResize({ w: card.w, h: Number(event.target.value) })}
        />
      </label>
    </section>
  )
}

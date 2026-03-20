import { useRef, type PointerEventHandler } from 'react'
import type { Card } from '../types'

type WireframeCardProps = {
  card: Card
  selected: boolean
  disabled: boolean
  onSelect: () => void
  onMove: (x: number, y: number) => void
}

export const WireframeCard = ({ card, selected, disabled, onSelect, onMove }: WireframeCardProps) => {
  const dragOffset = useRef({ x: 0, y: 0 })

  const handlePointerDown: PointerEventHandler<HTMLButtonElement> = (event) => {
    if (disabled) return

    const rect = event.currentTarget.getBoundingClientRect()
    dragOffset.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    onSelect()
  }

  const handlePointerMove: PointerEventHandler<HTMLButtonElement> = (event) => {
    if (disabled || !event.currentTarget.hasPointerCapture(event.pointerId)) return

    const parentRect = event.currentTarget.parentElement?.getBoundingClientRect()
    if (!parentRect) return

    onMove(
      event.clientX - parentRect.left - dragOffset.current.x,
      event.clientY - parentRect.top - dragOffset.current.y,
    )
  }

  return (
    <button
      type="button"
      className={`wireframe-card ${selected ? 'selected' : ''} ${card.locked ? 'locked' : ''}`}
      style={{ left: card.x, top: card.y, width: card.w, height: card.h }}
      onClick={onSelect}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
    >
      <span className="card-number">Card {card.id}</span>
      {!card.locked && <span className="card-hint">Drag me</span>}
    </button>
  )
}

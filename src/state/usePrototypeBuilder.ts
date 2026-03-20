import { useMemo, useState } from 'react'
import type { BuilderState, Card, CardId, PageLayout } from '../types'
import { createDefaultCard } from '../utils/defaultCard'
import { exportLayouts } from '../utils/exportLayouts'
import { clampCardRect } from '../utils/clamp'

const INITIAL_CARD_ID: CardId = 1

const sortCards = (cards: Card[]) => [...cards].sort((a, b) => a.id - b.id)

export const usePrototypeBuilder = () => {
  const [state, setState] = useState<BuilderState>({
    pageName: '',
    cards: [createDefaultCard(INITIAL_CARD_ID)],
    selectedCardId: INITIAL_CARD_ID,
    pageLocked: false,
    savedPages: [],
  })
  const [exportText, setExportText] = useState('')
  const [error, setError] = useState('')

  const selectedCard = useMemo(
    () => state.cards.find((card) => card.id === state.selectedCardId) ?? null,
    [state.cards, state.selectedCardId],
  )

  const addCard = () => {
    setState((current) => {
      const existingIds = new Set(current.cards.map((card) => card.id))
      const nextId = ([1, 2, 3, 4, 5, 6] as CardId[]).find((id) => !existingIds.has(id))
      if (!nextId || current.pageLocked) return current

      return {
        ...current,
        cards: sortCards([...current.cards, createDefaultCard(nextId)]),
        selectedCardId: nextId,
      }
    })
  }

  const updateCard = (cardId: CardId, patch: Partial<Card>) => {
    setState((current) => ({
      ...current,
      cards: current.cards.map((card) =>
        card.id === cardId ? { ...card, ...clampCardRect({ ...card, ...patch }) } : card,
      ),
    }))
  }

  const selectCard = (cardId: CardId) => {
    setState((current) => ({ ...current, selectedCardId: cardId }))
  }

  const toggleCardLock = (cardId: CardId) => {
    setState((current) => ({
      ...current,
      cards: current.cards.map((card) =>
        card.id === cardId ? { ...card, locked: !card.locked } : card,
      ),
    }))
  }

  const setPageName = (pageName: string) => {
    setError('')
    setState((current) => ({ ...current, pageName }))
  }

  const lockPage = () => {
    setState((current) => {
      if (!current.pageName.trim()) {
        setError('Page name is required before saving.')
        return current
      }
      if (current.pageLocked) return current

      const page: PageLayout = {
        name: current.pageName.trim(),
        cards: sortCards(current.cards).map(({ id, x, y, w, h }) => ({ id, x, y, w, h })),
      }

      setError('')
      return {
        ...current,
        pageLocked: true,
        savedPages: [...current.savedPages, page],
      }
    })
  }

  const createAnotherPage = () => {
    setError('')
    setExportText('')
    setState((current) => ({
      ...current,
      pageName: '',
      cards: [createDefaultCard(INITIAL_CARD_ID)],
      selectedCardId: INITIAL_CARD_ID,
      pageLocked: false,
    }))
  }

  const exportJson = () => {
    const sourcePages = state.pageLocked
      ? state.savedPages
      : [
          ...state.savedPages,
          {
            name: state.pageName.trim() || 'Untitled Page',
            cards: sortCards(state.cards).map(({ id, x, y, w, h }) => ({ id, x, y, w, h })),
          },
        ]

    setExportText(exportLayouts(sourcePages))
  }

  return {
    ...state,
    error,
    exportText,
    selectedCard,
    addCard,
    updateCard,
    selectCard,
    toggleCardLock,
    setPageName,
    lockPage,
    createAnotherPage,
    exportJson,
  }
}

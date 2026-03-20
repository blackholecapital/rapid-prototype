import { BuilderShell } from '../components/BuilderShell'
import { usePrototypeBuilder } from '../state/usePrototypeBuilder'

export default function App() {
  const builder = usePrototypeBuilder()

  return (
    <BuilderShell
      pageName={builder.pageName}
      cards={builder.cards}
      selectedCard={builder.selectedCard}
      selectedCardId={builder.selectedCardId}
      pageLocked={builder.pageLocked}
      savedPages={builder.savedPages}
      exportText={builder.exportText}
      error={builder.error}
      onPageNameChange={builder.setPageName}
      onAddCard={builder.addCard}
      onLockPage={builder.lockPage}
      onCreateAnotherPage={builder.createAnotherPage}
      onExportJson={builder.exportJson}
      onSelectCard={builder.selectCard}
      onMoveCard={(cardId, x, y) => builder.updateCard(cardId, { x, y })}
      onResizeCard={(updates) => {
        if (builder.selectedCard) {
          builder.updateCard(builder.selectedCard.id, updates)
        }
      }}
      onToggleCardLock={() => {
        if (builder.selectedCard) {
          builder.toggleCardLock(builder.selectedCard.id)
        }
      }}
    />
  )
}

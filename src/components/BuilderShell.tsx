import type { Card } from '../types'
import { CardInspector } from './CardInspector'
import { PageNameField } from './PageNameField'
import { SavedPagesPanel } from './SavedPagesPanel'
import { Toolbar } from './Toolbar'
import { WireframeCanvas } from './WireframeCanvas'
import type { PageLayout } from '../types'

type BuilderShellProps = {
  pageName: string
  cards: Card[]
  selectedCard: Card | null
  selectedCardId: Card['id'] | null
  pageLocked: boolean
  savedPages: PageLayout[]
  exportText: string
  error: string
  onPageNameChange: (value: string) => void
  onAddCard: () => void
  onLockPage: () => void
  onCreateAnotherPage: () => void
  onExportJson: () => void
  onSelectCard: (cardId: Card['id']) => void
  onMoveCard: (cardId: Card['id'], x: number, y: number) => void
  onResizeCard: (updates: Pick<Card, 'w' | 'h'>) => void
  onToggleCardLock: () => void
}

export const BuilderShell = ({
  pageName,
  cards,
  selectedCard,
  selectedCardId,
  pageLocked,
  savedPages,
  exportText,
  error,
  onPageNameChange,
  onAddCard,
  onLockPage,
  onCreateAnotherPage,
  onExportJson,
  onSelectCard,
  onMoveCard,
  onResizeCard,
  onToggleCardLock,
}: BuilderShellProps) => (
  <main className="builder-shell">
    <section className="builder-main">
      <header className="builder-header">
        <div>
          <p className="eyebrow">Rapid Prototype Builder</p>
          <h1>Desktop page wireframer</h1>
        </div>
        <PageNameField value={pageName} onChange={onPageNameChange} />
      </header>

      <Toolbar
        onAddCard={onAddCard}
        onLockPage={onLockPage}
        onCreateAnotherPage={onCreateAnotherPage}
        onExportJson={onExportJson}
        disableAddCard={cards.length >= 6 || pageLocked}
      />

      {error && <p className="error-banner">{error}</p>}

      <div className="frame-layout">
        <WireframeCanvas
          cards={cards}
          selectedCardId={selectedCardId}
          pageLocked={pageLocked}
          onSelectCard={onSelectCard}
          onMoveCard={onMoveCard}
        />

        <div className="side-column">
          <CardInspector card={selectedCard} onResize={onResizeCard} onToggleLock={onToggleCardLock} />
          <SavedPagesPanel pages={savedPages} />
        </div>
      </div>

      <section className="export-panel">
        <div className="panel-heading">
          <h2>JSON Export</h2>
        </div>
        <textarea readOnly value={exportText} placeholder="Exported JSON appears here." />
      </section>
    </section>
  </main>
)

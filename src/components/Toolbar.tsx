type ToolbarProps = {
  onAddCard: () => void
  onLockPage: () => void
  onCreateAnotherPage: () => void
  onExportJson: () => void
  disableAddCard: boolean
}

export const Toolbar = ({
  onAddCard,
  onLockPage,
  onCreateAnotherPage,
  onExportJson,
  disableAddCard,
}: ToolbarProps) => (
  <div className="toolbar">
    <button onClick={onAddCard} disabled={disableAddCard}>Add Card</button>
    <button onClick={onLockPage}>Lock In Your Page</button>
    <button onClick={onCreateAnotherPage}>Create Another Page</button>
    <button onClick={onExportJson}>Export JSON</button>
  </div>
)

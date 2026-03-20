import type { PageLayout } from '../types'

type SavedPagesPanelProps = {
  pages: PageLayout[]
}

export const SavedPagesPanel = ({ pages }: SavedPagesPanelProps) => (
  <aside className="saved-pages-panel">
    <div className="panel-heading">
      <h2>Saved Pages</h2>
      <span>{pages.length}</span>
    </div>
    <ul>
      {pages.length === 0 ? (
        <li className="empty-state">No saved pages yet.</li>
      ) : (
        pages.map((page, index) => (
          <li key={`${page.name}-${index}`}>
            <strong>{page.name}</strong>
            <span>{page.cards.length} cards</span>
          </li>
        ))
      )}
    </ul>
  </aside>
)

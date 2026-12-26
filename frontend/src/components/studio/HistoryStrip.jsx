import { Trash2 } from 'lucide-react'

export default function HistoryStrip({ images, selectedId, onSelect, onClear }) {
  return (
    <section className="history" aria-labelledby="history-heading">
      <div className="history__header">
        <h2 id="history-heading" className="history__title">
          History
        </h2>
        <button type="button" className="button button--quiet button--small" onClick={onClear}>
          <Trash2 size={15} aria-hidden="true" />
          Clear
        </button>
      </div>
      <ul className="history__list">
        {images.map((image) => (
          <li key={image.id}>
            <button
              type="button"
              className="history__item"
              aria-pressed={image.id === selectedId}
              aria-label={`Show image: ${image.prompt}`}
              onClick={() => onSelect(image.id)}
            >
              <img src={image.src} alt="" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

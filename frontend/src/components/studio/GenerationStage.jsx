import { memo } from 'react'
import { Download } from 'lucide-react'
import Alert from '../ui/Alert.jsx'
import Frame from './Frame.jsx'
import HistoryStrip from './HistoryStrip.jsx'
import LoadingCaption from './LoadingCaption.jsx'

function StageCaption({ image, isLoading, loadingText, size }) {
  if (isLoading) return <LoadingCaption>{loadingText}</LoadingCaption>
  if (!image) {
    return (
      <div className="stage__caption stage__caption--centered">
        <p className="stage__meta">{size}</p>
      </div>
    )
  }
  return (
    <div className="stage__caption">
      <div className="stage__text">
        <p className="stage__title stage__title--clamped">{image.prompt}</p>
        <p className="stage__meta">{size}</p>
      </div>
      <a className="button button--secondary" href={image.src} download="generated.png">
        <Download size={18} aria-hidden="true" />
        Download
      </a>
    </div>
  )
}

/** Preview, download and history. Memoised so typing a prompt does not re-render images. */
function GenerationStage({
  ref,
  width,
  height,
  image,
  images,
  isLoading,
  error,
  emptyHint,
  loadingText,
  onSelect,
  onClear,
  onDismissError,
}) {
  const shown = isLoading ? null : image
  const size = shown ?? { width, height }
  const state = isLoading ? 'loading' : shown ? 'done' : 'empty'

  return (
    <section ref={ref} className="stage" aria-label="Preview" aria-busy={isLoading}>
      {error && <Alert onDismiss={onDismissError}>{error}</Alert>}
      <Frame width={size.width} height={size.height} state={state}>
        {shown && (
          <img
            key={shown.id}
            className="frame__image"
            src={shown.src}
            alt={`Generated image: ${shown.prompt}`}
          />
        )}
        {state === 'empty' && (
          <div className="frame__message">
            <p className="frame__title">No images yet</p>
            <p>{emptyHint}</p>
          </div>
        )}
      </Frame>
      <StageCaption
        image={shown}
        isLoading={isLoading}
        loadingText={loadingText}
        size={`${size.width} × ${size.height} px`}
      />
      <p className="visually-hidden" role="status">
        {isLoading && loadingText}
        {shown && 'Image ready'}
      </p>
      {images.length > 0 && (
        <HistoryStrip
          images={images}
          selectedId={shown?.id}
          onSelect={onSelect}
          onClear={onClear}
        />
      )}
    </section>
  )
}

export default memo(GenerationStage)

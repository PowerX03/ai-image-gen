import { useState } from 'react'
import Alert from '../ui/Alert.jsx'
import CaptionResult from './CaptionResult.jsx'
import Frame from './Frame.jsx'
import LoadingCaption from './LoadingCaption.jsx'

const FEATURES = ['Advanced AI Vision', 'Natural Language', 'Fast Processing']
const DEFAULT_SIZE = { width: 4, height: 3 }

export default function CaptionStage({ ref, imageUrl, result, isLoading, error, onDismissError }) {
  const [size, setSize] = useState(DEFAULT_SIZE)
  const { width, height } = imageUrl ? size : DEFAULT_SIZE
  const state = isLoading ? 'reading' : imageUrl ? 'done' : 'empty'

  return (
    <section ref={ref} className="stage" aria-label="Generated Text" aria-busy={isLoading}>
      {error && <Alert onDismiss={onDismissError}>{error}</Alert>}
      <Frame width={width} height={height} state={state}>
        {imageUrl ? (
          <img
            key={imageUrl}
            className="frame__image"
            src={imageUrl}
            alt="Your upload"
            onLoad={({ currentTarget: { naturalWidth, naturalHeight } }) =>
              // SVGs without a size report 0.
              setSize(
                naturalWidth && naturalHeight
                  ? { width: naturalWidth, height: naturalHeight }
                  : DEFAULT_SIZE,
              )
            }
          />
        ) : (
          <div className="frame__message">
            <p className="frame__title">Ready to Analyze</p>
            <p>Upload an image and click &quot;Analyze Image&quot; to generate a text description</p>
            <ul className="frame__features">
              {FEATURES.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        )}
      </Frame>
      {isLoading && <LoadingCaption>Analyzing image with BLIP...</LoadingCaption>}
      {!isLoading && result && <CaptionResult key={result.id} {...result} />}
      <p className="visually-hidden" role="status">
        {isLoading && 'Analyzing image'}
        {!isLoading && result && `Analysis complete. ${result.text}`}
      </p>
    </section>
  )
}

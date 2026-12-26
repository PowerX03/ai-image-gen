import { useRef, useState } from 'react'
import CaptionForm from '../components/studio/CaptionForm.jsx'
import CaptionStage from '../components/studio/CaptionStage.jsx'
import { useAsyncTask } from '../hooks/useAsyncTask.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useImageFile } from '../hooks/useImageFile.js'
import { describeImage } from '../services/images.js'
import { revealOnSmallScreens } from '../utils/scroll.js'

const DEFAULT_QUESTION = 'Describe this image in detail.'

export default function ImageToTextPage() {
  useDocumentTitle('Image to Text - AI Image Generator')

  const source = useImageFile()
  const [question, setQuestion] = useState(DEFAULT_QUESTION)
  const [maxLength, setMaxLength] = useState(512)
  const [result, setResult] = useState(null)
  const { isLoading, error, run, clearError } = useAsyncTask()

  const sourceInputRef = useRef(null)
  const stageRef = useRef(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!source.image) {
      source.setError('Please upload an image first!')
      sourceInputRef.current?.focus()
      return
    }

    const { file, url } = source.image
    run(
      (signal) =>
        describeImage(
          { image: file, question: question.trim() || DEFAULT_QUESTION, maxLength },
          { signal },
        ),
      (description) => setResult({ ...description, id: Date.now(), imageUrl: url }),
    )
    revealOnSmallScreens(stageRef.current)
  }

  // A description only makes sense next to the image it was written for.
  const currentResult = result?.imageUrl === source.image?.url ? result : null

  return (
    <div className="studio">
      <CaptionForm
        source={source}
        sourceInputRef={sourceInputRef}
        question={question}
        onQuestionChange={setQuestion}
        maxLength={maxLength}
        onMaxLengthChange={setMaxLength}
        isLoading={isLoading}
        onSubmit={handleSubmit}
      />
      <CaptionStage
        ref={stageRef}
        imageUrl={source.image?.url}
        result={currentResult}
        isLoading={isLoading}
        error={error}
        onDismissError={clearError}
      />
    </div>
  )
}

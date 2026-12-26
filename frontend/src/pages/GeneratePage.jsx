import { useCallback, useRef, useState } from 'react'
import GenerationForm from '../components/studio/GenerationForm.jsx'
import GenerationStage from '../components/studio/GenerationStage.jsx'
import { useAsyncTask } from '../hooks/useAsyncTask.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useImageFile } from '../hooks/useImageFile.js'
import { useImageHistory } from '../hooks/useImageHistory.js'
import { generateImage } from '../services/images.js'
import { DEFAULT_SETTINGS, GENERATION_MODES, toRequestFields } from '../utils/generationModes.js'
import { revealOnSmallScreens } from '../utils/scroll.js'

/** Text to image and image to image: the same workspace with different settings. */
export default function GeneratePage({ mode: modeId }) {
  const mode = GENERATION_MODES[modeId]
  useDocumentTitle(mode.documentTitle)

  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [promptError, setPromptError] = useState('')
  const source = useImageFile()
  const history = useImageHistory()
  const { isLoading, error, run, clearError } = useAsyncTask()

  const promptRef = useRef(null)
  const sourceInputRef = useRef(null)
  const stageRef = useRef(null)

  const handleChange = useCallback((name, value) => {
    setSettings((previous) => ({ ...previous, [name]: value }))
    if (name === 'prompt') setPromptError('')
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()

    const isPromptMissing = !settings.prompt.trim()
    const isSourceMissing = mode.needsSourceImage && !source.image
    if (isPromptMissing) setPromptError('Please write a prompt first')
    if (isSourceMissing) source.setError('Please upload an image for img2img mode')
    if (isSourceMissing || isPromptMissing) {
      const firstInvalid = isSourceMissing ? sourceInputRef : promptRef
      firstInvalid.current?.focus()
      return
    }

    const { prompt, width, height } = settings
    const fields = toRequestFields(mode.id, settings, source.image?.file)
    run(
      (signal) => generateImage(fields, { signal }),
      (src) => history.add({ src, prompt, width, height }),
    )
    revealOnSmallScreens(stageRef.current)
  }

  return (
    <div className="studio">
      <GenerationForm
        mode={mode}
        settings={settings}
        onChange={handleChange}
        promptError={promptError}
        promptRef={promptRef}
        sourceImage={source}
        sourceInputRef={sourceInputRef}
        isLoading={isLoading}
        onSubmit={handleSubmit}
      />
      <GenerationStage
        ref={stageRef}
        width={settings.width}
        height={settings.height}
        image={history.selected}
        images={history.images}
        isLoading={isLoading}
        error={error}
        emptyHint={mode.emptyHint}
        loadingText={mode.loadingText}
        onSelect={history.select}
        onClear={history.clear}
        onDismissError={clearError}
      />
    </div>
  )
}

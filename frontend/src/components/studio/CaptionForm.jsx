import Button from '../ui/Button.jsx'
import ImagePicker from '../ui/ImagePicker.jsx'
import RangeField from '../ui/RangeField.jsx'
import TextField from '../ui/TextField.jsx'
import ControlPanel from './ControlPanel.jsx'

const QUICK_PROMPTS = [
  { label: 'Describe', prompt: 'Describe this image in detail.' },
  { label: 'Objects', prompt: 'What objects are in this image?' },
  { label: 'Subject', prompt: 'What is the main subject of this image?' },
  { label: 'Mood', prompt: 'What emotions or mood does this image convey?' },
]

export default function CaptionForm({
  source,
  sourceInputRef,
  question,
  onQuestionChange,
  maxLength,
  onMaxLengthChange,
  isLoading,
  onSubmit,
}) {
  return (
    <ControlPanel
      title="Analyze Image"
      onSubmit={onSubmit}
      action={
        <Button type="submit" isLoading={isLoading} loadingLabel="Analyzing...">
          Analyze Image
        </Button>
      }
    >
      <ImagePicker
        ref={sourceInputRef}
        label="Upload Image"
        image={source.image}
        error={source.error}
        onSelect={source.select}
        onClear={source.clear}
      />
      <div className="stack stack--tight">
        <TextField
          label="Question / Prompt"
          multiline
          rows={3}
          placeholder="Ask a question about the image or leave blank for general description..."
          value={question}
          onChange={(event) => onQuestionChange(event.target.value)}
        />
        <div className="chips" role="group" aria-label="Quick prompts">
          {QUICK_PROMPTS.map(({ label, prompt }) => (
            <button
              key={label}
              type="button"
              className="chip"
              aria-pressed={question === prompt}
              onClick={() => onQuestionChange(prompt)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {/* A step of 4 is the largest that reaches both the default (512) and the maximum. */}
      <RangeField
        label="Max Length"
        min={100}
        max={1024}
        step={4}
        value={maxLength}
        onChange={onMaxLengthChange}
      />
    </ControlPanel>
  )
}

import { ChevronDown } from 'lucide-react'
import { DIMENSIONS, SAMPLERS } from '../../utils/generationModes.js'
import Button from '../ui/Button.jsx'
import ImagePicker from '../ui/ImagePicker.jsx'
import RangeField from '../ui/RangeField.jsx'
import SelectField from '../ui/SelectField.jsx'
import TextField from '../ui/TextField.jsx'
import ControlPanel from './ControlPanel.jsx'

const SIZE_OPTIONS = DIMENSIONS.map((size) => ({ value: size, label: `${size}px` }))
const SAMPLER_OPTIONS = SAMPLERS.map((name) => ({ value: name, label: name }))

export default function GenerationForm({
  mode,
  settings,
  onChange,
  promptError,
  promptRef,
  sourceImage,
  sourceInputRef,
  isLoading,
  onSubmit,
}) {
  /** Props for a text-like control bound to one setting. */
  const bind = (name) => ({
    value: settings[name],
    onChange: (event) => onChange(name, event.target.value),
  })
  const bindSize = (name) => ({
    value: settings[name],
    onChange: (event) => onChange(name, Number(event.target.value)),
  })
  const bindRange = (name) => ({
    value: settings[name],
    onChange: (value) => onChange(name, value),
  })

  return (
    <ControlPanel
      title={mode.title}
      onSubmit={onSubmit}
      action={
        <Button type="submit" isLoading={isLoading} loadingLabel="Generating...">
          Generate
        </Button>
      }
    >
      {mode.needsSourceImage && (
        <ImagePicker
          ref={sourceInputRef}
          label="Source Image"
          image={sourceImage.image}
          error={sourceImage.error}
          onSelect={sourceImage.select}
          onClear={sourceImage.clear}
        />
      )}
      <TextField
        ref={promptRef}
        label="Prompt"
        multiline
        rows={4}
        placeholder={mode.promptPlaceholder}
        error={promptError}
        {...bind('prompt')}
      />
      <TextField
        label="Negative Prompt"
        placeholder="What to avoid (optional)"
        {...bind('negativePrompt')}
      />
      {mode.needsSourceImage && (
        <RangeField
          label="Denoising Strength"
          min={0}
          max={1}
          step={0.01}
          {...bindRange('denoisingStrength')}
        />
      )}
      <div className="columns">
        <SelectField label="Width" options={SIZE_OPTIONS} {...bindSize('width')} />
        <SelectField label="Height" options={SIZE_OPTIONS} {...bindSize('height')} />
      </div>
      <RangeField label="Sampling Steps" {...mode.steps} {...bindRange('steps')} />
      <RangeField label="CFG Scale" {...mode.cfgScale} {...bindRange('cfgScale')} />
      <details className="disclosure">
        <summary>
          Advanced Options
          <ChevronDown size={18} aria-hidden="true" />
        </summary>
        <div className="stack disclosure__content">
          <SelectField label="Sampler" options={SAMPLER_OPTIONS} {...bind('sampler')} />
          <TextField
            label="Seed"
            type="number"
            min={-1}
            hint="Use -1 for a random seed."
            {...bind('seed')}
          />
          <div className="columns">
            <TextField label="Batch size" type="number" min={1} max={8} {...bind('batchSize')} />
            <TextField label="Iterations" type="number" min={1} max={8} {...bind('iterations')} />
          </div>
          <p className="field__hint">Only the first image of a batch is shown.</p>
        </div>
      </details>
    </ControlPanel>
  )
}

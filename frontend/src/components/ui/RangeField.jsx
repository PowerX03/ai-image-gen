import { useId } from 'react'

export default function RangeField({ label, value, min, max, step = 1, onChange }) {
  const id = useId()
  const fill = ((value - min) / (max - min)) * 100

  return (
    <div className="field">
      <div className="range__header">
        <label className="field__label" htmlFor={id}>
          {label}
        </label>
        <output className="range__value" htmlFor={id}>
          {value}
        </output>
      </div>
      <input
        id={id}
        className="range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--fill': `${fill}%` }}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  )
}

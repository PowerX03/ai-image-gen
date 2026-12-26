import { ChevronDown } from 'lucide-react'
import Field from './Field.jsx'

/** `options` is a list of { value, label }. */
export default function SelectField({ label, options, ...props }) {
  return (
    <Field label={label}>
      {(fieldProps) => (
        <div className="select">
          <select className="input" {...fieldProps} {...props}>
            {options.map(({ value, label: optionLabel }) => (
              <option key={value} value={value}>
                {optionLabel}
              </option>
            ))}
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </div>
      )}
    </Field>
  )
}

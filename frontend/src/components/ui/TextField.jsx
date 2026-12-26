import Field from './Field.jsx'

export default function TextField({ label, hint, error, multiline = false, ...props }) {
  const Control = multiline ? 'textarea' : 'input'
  return (
    <Field label={label} hint={hint} error={error}>
      {(fieldProps) => <Control className="input" {...fieldProps} {...props} />}
    </Field>
  )
}

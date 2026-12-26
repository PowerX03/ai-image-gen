import { useCallback, useState } from 'react'

/** Small form state helper: values, per-field errors and focusing the first invalid field. */
export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const setValue = useCallback((name, value) => {
    setValues((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: undefined }))
  }, [])

  /** Props for a text input bound to one value. */
  const bind = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (event) => setValue(name, event.target.value),
  })

  /** Returns true when every field is valid. */
  const check = (formElement) => {
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const [firstInvalid] = Object.keys(nextErrors)
    if (firstInvalid) formElement.elements[firstInvalid]?.focus()
    return !firstInvalid
  }

  return { values, errors, setValue, bind, check }
}

import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Runs one abortable request at a time and tracks its loading and error state.
 * The request is aborted when the component unmounts.
 */
export function useAsyncTask() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const controllerRef = useRef(null)

  useEffect(() => () => controllerRef.current?.abort(), [])

  const run = useCallback(async (task, onSuccess) => {
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller
    setIsLoading(true)
    setError('')
    try {
      const result = await task(controller.signal)
      if (!controller.signal.aborted) onSuccess(result)
    } catch (caught) {
      if (!controller.signal.aborted) setError(caught.message)
    } finally {
      if (!controller.signal.aborted) setIsLoading(false)
    }
  }, [])

  const clearError = useCallback(() => setError(''), [])

  return { isLoading, error, run, clearError }
}

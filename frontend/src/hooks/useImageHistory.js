import { useCallback, useState } from 'react'

/** Images generated in this visit, newest first, and which one is on display. */
export function useImageHistory() {
  const [images, setImages] = useState([])
  const [selectedId, setSelectedId] = useState(null)

  const add = useCallback((image) => {
    const id = crypto.randomUUID?.() ?? `${Date.now()}`
    setImages((previous) => [{ ...image, id }, ...previous])
    setSelectedId(id)
  }, [])

  const clear = useCallback(() => {
    setImages([])
    setSelectedId(null)
  }, [])

  const selected = images.find((image) => image.id === selectedId) ?? null

  return { images, selected, select: setSelectedId, add, clear }
}

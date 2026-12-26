import { useCallback, useEffect, useRef, useState } from 'react'

/** Holds one user-selected image together with an object URL for previewing it. */
export function useImageFile() {
  const [image, setImage] = useState(null)
  const [error, setError] = useState('')
  const urlRef = useRef(null)

  const releaseUrl = useCallback(() => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    urlRef.current = null
  }, [])

  const select = useCallback(
    (file) => {
      if (!file) return
      if (!file.type.startsWith('image/')) {
        setError('Please choose an image file (JPG, PNG or WebP).')
        return
      }
      releaseUrl()
      urlRef.current = URL.createObjectURL(file)
      setImage({ file, url: urlRef.current })
      setError('')
    },
    [releaseUrl],
  )

  const clear = useCallback(() => {
    releaseUrl()
    setImage(null)
    setError('')
  }, [releaseUrl])

  useEffect(() => releaseUrl, [releaseUrl])

  return { image, error, setError, select, clear }
}

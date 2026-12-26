import { useId, useRef, useState } from 'react'
import { ImageUp, X } from 'lucide-react'
import { formatFileSize } from '../../utils/format.js'
import FieldError from './FieldError.jsx'

/** File input with drag and drop. Pair with the useImageFile hook. */
export default function ImagePicker({ label, image, error, onSelect, onClear, ref }) {
  const id = useId()
  const localRef = useRef(null)
  const inputRef = ref ?? localRef
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = (event) => {
    event.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false)
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)
    onSelect(event.dataTransfer.files[0])
  }

  const handleChange = (event) => {
    onSelect(event.target.files[0])
    // Lets the same file be picked again after it was removed.
    event.target.value = ''
  }

  const handleClear = () => {
    onClear()
    inputRef.current?.focus()
  }

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <div
        className="picker"
        data-dragging={isDragging || undefined}
        data-filled={image ? true : undefined}
        onDragEnter={handleDragOver}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          id={id}
          className="picker__input visually-hidden"
          type="file"
          accept="image/*"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={handleChange}
        />
        <label className="picker__target" htmlFor={id}>
          {image ? (
            <>
              <img className="picker__thumb" src={image.url} alt="" />
              <span className="picker__text">
                <span className="picker__name">{image.file.name}</span>
                <span className="picker__meta">{formatFileSize(image.file.size)}, click to replace</span>
              </span>
            </>
          ) : (
            <>
              <ImageUp size={22} aria-hidden="true" />
              <span className="picker__text">
                <span>Drop image here or click to upload</span>
                <span className="picker__meta">Supports JPG, PNG, WebP</span>
              </span>
            </>
          )}
        </label>
        {image && (
          <button type="button" className="icon-button" onClick={handleClear}>
            <X size={18} aria-hidden="true" />
            <span className="visually-hidden">Remove image</span>
          </button>
        )}
      </div>
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  )
}

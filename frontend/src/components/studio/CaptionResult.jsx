import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useToast } from '../../context/toast.js'
import Button from '../ui/Button.jsx'

const COPIED_MS = 2000

export default function CaptionResult({ text, question }) {
  const [isCopied, setIsCopied] = useState(false)
  const showToast = useToast()

  useEffect(() => {
    if (!isCopied) return undefined
    const timer = setTimeout(() => setIsCopied(false), COPIED_MS)
    return () => clearTimeout(timer)
  }, [isCopied])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setIsCopied(true)
    } catch {
      showToast('Failed to copy text to clipboard', 'error')
    }
  }

  const Icon = isCopied ? Check : Copy

  return (
    <div className="caption">
      <div className="caption__header">
        <h2 className="caption__question">{question}</h2>
        <Button variant="secondary" onClick={handleCopy}>
          <Icon size={18} aria-hidden="true" />
          {isCopied ? 'Copied!' : 'Copy Text'}
        </Button>
      </div>
      <p className="caption__text">{text}</p>
    </div>
  )
}

import { useCallback, useRef, useState } from 'react'
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react'
import { ToastContext } from './toast.js'

const VISIBLE_MS = 5000
const EXIT_MS = 200
const MAX_TOASTS = 3
const ICONS = { success: CircleCheck, error: CircleAlert, info: Info }

export default function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(0)

  const dismiss = useCallback((id) => {
    setToasts((all) => all.map((toast) => (toast.id === id ? { ...toast, isLeaving: true } : toast)))
    setTimeout(() => setToasts((all) => all.filter((toast) => toast.id !== id)), EXIT_MS)
  }, [])

  const showToast = useCallback(
    (message, type = 'info') => {
      const id = nextId.current++
      setToasts((all) => [...all, { id, message, type }].slice(-MAX_TOASTS))
      setTimeout(() => dismiss(id), VISIBLE_MS)
    },
    [dismiss],
  )

  return (
    <ToastContext value={showToast}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map(({ id, message, type, isLeaving }) => {
          const Icon = ICONS[type]
          return (
            <div key={id} className={`toast toast--${type}`} data-leaving={isLeaving || undefined}>
              <Icon className="toast__icon" size={18} aria-hidden="true" />
              <p>{message}</p>
              <button type="button" className="icon-button" onClick={() => dismiss(id)}>
                <X size={16} aria-hidden="true" />
                <span className="visually-hidden">Dismiss</span>
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext>
  )
}

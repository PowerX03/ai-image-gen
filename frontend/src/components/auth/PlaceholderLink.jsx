import { useToast } from '../../context/toast.js'

/** For links whose destination does not exist yet (they were "#" on the original site). */
export default function PlaceholderLink({ children }) {
  const showToast = useToast()
  return (
    <button
      type="button"
      className="text-link"
      onClick={() => showToast(`${children.replace('?', '')}: coming soon!`)}
    >
      {children}
    </button>
  )
}

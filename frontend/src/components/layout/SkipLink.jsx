/** A button rather than an anchor: "#main" would be read as a route by HashRouter. */
export default function SkipLink() {
  return (
    <button
      type="button"
      className="skip-link"
      onClick={() => document.getElementById('main')?.focus()}
    >
      Skip to content
    </button>
  )
}

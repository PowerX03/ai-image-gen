/** Settings column with its main action pinned to the bottom edge. */
export default function ControlPanel({ title, action, onSubmit, children }) {
  return (
    <form className="panel" onSubmit={onSubmit} noValidate>
      <div className="panel__body stack">
        <h1 className="panel__title">{title}</h1>
        {children}
      </div>
      <div className="panel__footer">{action}</div>
    </form>
  )
}

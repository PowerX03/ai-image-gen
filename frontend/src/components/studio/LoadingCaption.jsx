import ElapsedTime from './ElapsedTime.jsx'

export default function LoadingCaption({ children }) {
  return (
    <div className="stage__caption">
      <div className="stage__text">
        <p className="stage__title">{children}</p>
        <p className="stage__meta">This may take a moment</p>
      </div>
      <ElapsedTime />
    </div>
  )
}

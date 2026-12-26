/**
 * The picture frame at the centre of the stage. It takes the shape of the
 * requested size and shows latent noise until there is an image to reveal.
 */
export default function Frame({ width, height, state, children }) {
  return (
    <div className="frame-area">
      <div className="frame" data-state={state} style={{ '--ratio': width / height }}>
        {children}
        <div className="frame__noise" aria-hidden="true" />
      </div>
    </div>
  )
}

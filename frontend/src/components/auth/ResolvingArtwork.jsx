import noise from '../../assets/images/resolve-1.png'
import rough from '../../assets/images/resolve-2.png'
import nearly from '../../assets/images/resolve-3.png'
import finished from '../../assets/images/resolve-4.webp'

/** A landscape emerging from noise in four steps, the way a diffusion model draws. */
export default function ResolvingArtwork() {
  return (
    <div className="artwork" aria-hidden="true">
      <img src={finished} alt="" width="960" height="1200" />
      {[nearly, rough, noise].map((src) => (
        <img key={src} className="artwork__step" src={src} alt="" width="120" height="150" />
      ))}
    </div>
  )
}

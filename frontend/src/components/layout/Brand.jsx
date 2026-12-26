import { Link } from 'react-router'

export default function Brand() {
  return (
    <Link to="/" className="brand" aria-label="AI Image Generator, home">
      <svg className="brand__mark" viewBox="0 0 20 20" aria-hidden="true">
        <path opacity=".3" d="M0 0h5v5H0z" />
        <path opacity=".45" d="M10 0h5v5h-5zM0 10h5v5H0z" />
        <path opacity=".6" d="M5 5h5v5H5z" />
        <path opacity=".8" d="M15 5h5v5h-5zM5 15h5v5H5z" />
        <path d="M10 10h10v10H10z" />
      </svg>
      <span className="brand__name">AI Image Generator</span>
    </Link>
  )
}

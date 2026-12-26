import { ArrowLeft } from 'lucide-react'
import { Link, Outlet } from 'react-router'
import ResolvingArtwork from '../auth/ResolvingArtwork.jsx'
import Brand from './Brand.jsx'
import SkipLink from './SkipLink.jsx'

export default function AuthLayout() {
  return (
    <div className="auth">
      <SkipLink />
      <header className="auth__header">
        <Brand />
        <Link to="/" className="text-link auth__back">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Home
        </Link>
      </header>
      <main id="main" className="auth__main" tabIndex={-1}>
        <Outlet />
      </main>
      <ResolvingArtwork />
    </div>
  )
}

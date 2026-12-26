import { NavLink } from 'react-router'
import AccountMenu from './AccountMenu.jsx'
import Brand from './Brand.jsx'

const LINKS = [
  { to: '/', label: 'Text to image' },
  { to: '/img2img', label: 'Image to image' },
  { to: '/img2text', label: 'Image to text' },
]

export default function Header() {
  return (
    <header className="header">
      <Brand />
      <nav className="nav" aria-label="Main">
        {LINKS.map(({ to, label }) => (
          <NavLink key={to} to={to} end className="nav__link">
            {label}
          </NavLink>
        ))}
      </nav>
      <AccountMenu />
    </header>
  )
}

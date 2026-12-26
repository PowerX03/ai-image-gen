import { Outlet } from 'react-router'
import Header from './Header.jsx'
import SkipLink from './SkipLink.jsx'

export default function AppLayout() {
  return (
    <div className="app">
      <SkipLink />
      <Header />
      <main id="main" className="app__main" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  )
}

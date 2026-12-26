import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

/** Moves focus to the new page after navigation so screen readers announce it. */
export default function RouteFocus() {
  const { pathname } = useLocation()
  const previousPathname = useRef(pathname)

  useEffect(() => {
    if (previousPathname.current === pathname) return
    previousPathname.current = pathname
    window.scrollTo(0, 0)
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])

  return null
}

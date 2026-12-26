import { useCallback, useMemo, useState } from 'react'
import { logout } from '../services/auth.js'
import { clearSession, readSession, writeSession } from '../services/sessionStorage.js'
import { SessionContext } from './session.js'

export default function SessionProvider({ children }) {
  const [session, setSession] = useState(readSession)

  const signIn = useCallback((nextSession, options) => {
    writeSession(nextSession, options)
    setSession(nextSession)
  }, [])

  const signOut = useCallback(() => {
    if (session && !session.isDemo) logout(session.token)
    clearSession()
    setSession(null)
  }, [session])

  const value = useMemo(() => ({ session, signIn, signOut }), [session, signIn, signOut])
  return <SessionContext value={value}>{children}</SessionContext>
}

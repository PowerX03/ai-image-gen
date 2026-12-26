import { LogOut } from 'lucide-react'
import { Link } from 'react-router'
import { useSession } from '../../context/session.js'
import { useToast } from '../../context/toast.js'

export default function AccountMenu() {
  const { session, signOut } = useSession()
  const showToast = useToast()

  if (!session) {
    return (
      <Link to="/login" className="button button--quiet button--small account">
        Sign in
      </Link>
    )
  }

  const handleSignOut = () => {
    signOut()
    showToast('Signed out', 'success')
  }

  return (
    <div className="account">
      <span className="account__name" title={session.email}>
        {session.username}
      </span>
      <button type="button" className="icon-button" onClick={handleSignOut} title="Sign out">
        <LogOut size={18} aria-hidden="true" />
        <span className="visually-hidden">Sign out</span>
      </button>
    </div>
  )
}

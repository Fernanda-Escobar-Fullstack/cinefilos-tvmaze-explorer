import {useEffect, useRef} from 'react'
import {Navigate} from 'react-router-dom'
import {useAuth} from './core/Auth'

/** Ends the local demonstration session; no server tokens are involved. */
export function Logout() {
  const {logout} = useAuth()
  const logoutRef = useRef(logout)
  useEffect(() => {logoutRef.current()}, [])
  return <Navigate to='/shows' replace />
}

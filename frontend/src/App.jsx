import { useEffect, useState } from 'react'
import Login from './components/Login'
import Home from './pages/Home'
import { getSession, logout } from './auth'

export default function App() {
  const [session, setSession] = useState(null)
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    setSession(getSession())
    setChecked(true)
  }, [])

  if (!checked) return null

  if (!session) {
    return <Login onSuccess={setSession} />
  }

  return (
    <Home
      session={session}
      onLogout={() => {
        logout()
        setSession(null)
      }}
    />
  )
}

import { useState } from 'react'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import { ToastProvider } from './components/Toast'
import { handleLogout } from './data/backend'

export default function App() {
  // screen: 'landing' | 'auth' | 'app'
  const [screen, setScreen] = useState('landing')
  const [authMode, setAuthMode] = useState('login')
  const [user, setUser] = useState(null)

  const openAuth = (mode) => { setAuthMode(mode); setScreen('auth') }
  const onLoginSuccess = (u) => { setUser(u); setScreen('app') }
  const logout = async () => { await handleLogout(); setUser(null); setScreen('landing') }

  return (
    <ToastProvider>
      {screen === 'landing' && <Landing onAuth={openAuth} />}
      {screen === 'auth' && (
        <Auth
          mode={authMode}
          onBack={() => setScreen('landing')}
          onSuccess={onLoginSuccess}
        />
      )}
      {screen === 'app' && <Dashboard user={user} onLogout={logout} />}
    </ToastProvider>
  )
}

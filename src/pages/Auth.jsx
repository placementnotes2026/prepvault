import { useState } from 'react'
import { handleLogin, handleSignup } from '../data/backend'
import Logo from '../components/Logo'

export default function Auth({ mode, onBack, onSuccess }) {
  const [tab, setTab] = useState(mode || 'login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [err, setErr] = useState('')

  const submit = async () => {
    setErr('')
    if (!email || !pass) { setErr('Enter both email and password.'); return }
    let res
    if (tab === 'signup') {
      if (!name) { setErr('Enter your name.'); return }
      res = await handleSignup(name, email, pass)
    } else {
      res = await handleLogin(email, pass)
    }
    if (res.ok) onSuccess(res.user)
    else setErr(res.message || 'Something went wrong.')
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-top">
          <Logo />
          <button className="icon-btn" onClick={onBack} title="Back">←</button>
        </div>

        <div className="tabs">
          <div className={`tab ${tab === 'login' ? 'active' : ''}`} onClick={() => { setTab('login'); setErr('') }}>Sign in</div>
          <div className={`tab ${tab === 'signup' ? 'active' : ''}`} onClick={() => { setTab('signup'); setErr('') }}>Create account</div>
        </div>

        <h1>{tab === 'signup' ? 'Create your account' : 'Sign in to read'}</h1>
        <p className="sub">{tab === 'signup' ? 'Make a free account — all notes included.' : 'All notes, PYQs and company papers in one place.'}</p>

        {tab === 'signup' && (
          <div className="field">
            <label>Full name</label>
            <input type="text" placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
          </div>
        )}
        <div className="field">
          <label>Email</label>
          <input type="email" placeholder="you@email.com" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="field">
          <label>Password</label>
          <input type="password" placeholder="••••••••" value={pass}
            onChange={e => setPass(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submit()} />
        </div>
        <button className="btn full" onClick={submit}>{tab === 'signup' ? 'Create account' : 'Sign in'}</button>
        <div className="err">{err}</div>

        <div className="note-backend">
          ⚙️ Frontend demo — connect your backend in <code>src/data/backend.js</code>.<br />
          Test: any email/password works. Use <code>admin@</code> for admin role.
        </div>
      </div>
    </div>
  )
}

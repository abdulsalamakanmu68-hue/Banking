import { useState } from 'react'

function LoginPage({ onLogin }) {
  const [userId, setUserId] = useState('')
  const [password, setPassword] = useState('')
  const [saveUserId, setSaveUserId] = useState(true)

  const handleSubmit = (event) => {
    event.preventDefault()
    onLogin()
  }

  return (
    <div className="login-screen">
      <header className="top-header">
        <div className="brand">
          <span>Banking</span>
          <span className="brand-mark">/</span>
        </div>
        <a href="#language" className="header-link">
          Espanol
        </a>
      </header>

      <section className="login-panel">
        <div className="login-copy">
          <p className="eyebrow">Secure access</p>
          <h1>Log in to online banking</h1>
          <p>
            View your accounts, payments, transfers, and recent activity from
            one simple dashboard.
          </p>
        </div>

        <form className="login-card" onSubmit={handleSubmit}>
          <label>
            User ID
            <input
              type="text"
              value={userId}
              onChange={(event) => setUserId(event.target.value)}
              autoComplete="username"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </label>

          <div className="form-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={saveUserId}
                onChange={(event) => setSaveUserId(event.target.checked)}
              />
              Save this User ID
            </label>
            <div className="help-links">
              <a href="#forgot-user">Forgot User ID?</a>
              <a href="#forgot-password">Forgot Password?</a>
            </div>
          </div>

          <button type="submit">Log in</button>
        </form>
      </section>
    </div>
  )
}

export default LoginPage

import { useState } from 'react'

function App() {
  const [activeTab, setActiveTab] = useState('signup')

  const [signupUsername, setSignupUsername] = useState('')
  const [signupEmail, setSignupEmail] = useState('')
  const [signupPassword, setSignupPassword] = useState('')

  const [signinEmail, setSigninEmail] = useState('')
  const [signinPassword, setSigninPassword] = useState('')

  const indicatorLeft = activeTab === 'signup' ? '0%' : '50%'

  const handleSignin = async () => {
    try {
      const res = await fetch('http://localhost:8080/ecom/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: signinEmail, password: signinPassword }),
      })
      if (!res.ok) throw new Error('Login failed!')
      await res.json()
      alert('Login successful!')
    } catch (err) {
      alert(err.message || 'Error connecting to server!')
    }
  }

  const handleSignup = async () => {
    try {
      const res = await fetch('http://localhost:8080/ecom/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: signupUsername, email: signupEmail, password: signupPassword }),
      })
      if (!res.ok) throw new Error('User Registration failed!')
      await res.json()
      alert('User Registration successful!')
    } catch (err) {
      alert(err.message || 'Error connecting to server!')
    }
  }

  return (
    <div className="container">
      <div className="form-box">
        <img
          id="mountainImage"
          src="https://w7.pngwing.com/pngs/48/408/png-transparent-cartoon-snow-mountain-snow-mountain-snow-cartoon-thumbnail.png"
          alt="img not loaded"
          style={{ width: 30, height: 30, display: 'flex' }}
        />

        <div className="tab-header">
          <button
            className={`tab-btn ${activeTab === 'signup' ? 'active' : ''}`}
            data-target="signupForm"
            onClick={() => setActiveTab('signup')}
            type="button"
          >
            Sign Up
          </button>
          <button
            className={`tab-btn ${activeTab === 'signin' ? 'active' : ''}`}
            data-target="signinForm"
            onClick={() => setActiveTab('signin')}
            type="button"
          >
            Sign In
          </button>
          <span className="tab-indicator" style={{ left: indicatorLeft }}></span>
        </div>

        <form id="signupForm" className={`form-content ${activeTab === 'signup' ? 'active' : ''}`} onSubmit={(e) => e.preventDefault()}>
          <div className="input-group">
            <div className="input-field">
              <i className="fa-solid fa-user"></i>
              <input
                type="text"
                placeholder="User Name"
                value={signupUsername}
                onChange={(e) => setSignupUsername(e.target.value)}
              />
            </div>
            <div className="input-field">
              <i className="fa-solid fa-envelope"></i>
              <input
                type="email"
                placeholder="Email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
              />
            </div>
            <div className="input-field">
              <i className="fa-solid fa-lock"></i>
              <input
                type="password"
                placeholder="Password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
              />
            </div>
          </div>
          <div className="btn-field">
            <button type="button" id="signupSubmit" onClick={handleSignup}>Register</button>
          </div>
        </form>

        <form id="signinForm" className={`form-content ${activeTab === 'signin' ? 'active' : ''}`} onSubmit={(e) => e.preventDefault()}>
          <div className="input-group">
            <div className="input-field">
              <i className="fa-solid fa-envelope"></i>
              <input
                type="email"
                placeholder="Email"
                value={signinEmail}
                onChange={(e) => setSigninEmail(e.target.value)}
              />
            </div>
            <div className="input-field">
              <i className="fa-solid fa-lock"></i>
              <input
                type="password"
                placeholder="Password"
                value={signinPassword}
                onChange={(e) => setSigninPassword(e.target.value)}
              />
            </div>
            <p>Forgot password? <a href="#">Click Here!</a></p>
          </div>
          <div className="btn-field">
            <button type="button" id="signinSubmit" onClick={handleSignin}>Login</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default App

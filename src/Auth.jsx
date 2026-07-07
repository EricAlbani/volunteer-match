import { useState } from 'react'
import { supabase } from './supabaseClient'

function Auth() {
  const [isSignUp, setIsSignUp] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [role, setRole] = useState('volunteer')
  const [message, setMessage] = useState('')

  const handleSignUp = async (e) => {
  e.preventDefault()
  setMessage('')

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role: role,
      },
    },
  })

  if (error) {
    setMessage(error.message)
  } else {
    setMessage('Account created! Check your email to confirm, then log in.')
  }
}

  const handleLogIn = async (e) => {
    e.preventDefault()
    setMessage('')

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setMessage(error.message)
    } else {
      setMessage('Logged in successfully!')
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto' }}>
      <h2>{isSignUp ? 'Sign Up' : 'Log In'}</h2>

      <form onSubmit={isSignUp ? handleSignUp : handleLogIn}>
        {isSignUp && (
          <div>
            <label>Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>
        )}

        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {isSignUp && (
          <div>
            <label>I am a...</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="volunteer">Volunteer</option>
              <option value="organization">Organization</option>
            </select>
          </div>
        )}

        <button type="submit">{isSignUp ? 'Sign Up' : 'Log In'}</button>
      </form>

      <p>{message}</p>

      <button onClick={() => setIsSignUp(!isSignUp)}>
        {isSignUp ? 'Already have an account? Log in' : "Need an account? Sign up"}
      </button>
    </div>
  )
}

export default Auth
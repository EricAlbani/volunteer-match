import { useEffect } from 'react'
import { supabase } from './supabaseClient'

function App() {
  useEffect(() => {
    console.log('Supabase client:', supabase)
    console.log('Connected to:', supabase.supabaseUrl)
  }, [])

  return (
    <div>
      <h1>Volunteer Match</h1>
      <p>Check the browser console (F12) — you should see Supabase connection info logged.</p>
    </div>
  )
}

export default App
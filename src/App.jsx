import { useAuth } from './useAuth'
import Auth from './Auth'
import OrgDashboard from './OrgDashboard'
import { supabase } from './supabaseClient'
import VolunteerDashboard from './VolunteerDashboard'

function App() {
  const { user, profile, loading } = useAuth()

  if (loading) return <p>Loading...</p>

  if (!user) {
    return <Auth />
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h1>Welcome, {profile?.full_name || 'there'}!</h1>
        <button onClick={() => supabase.auth.signOut()}>Log Out</button>
      </div>

      {profile?.role === 'organization' && <OrgDashboard user={user} />}
      {profile?.role === 'volunteer' && <VolunteerDashboard user={user} />}
    </div>
  )
}

export default App
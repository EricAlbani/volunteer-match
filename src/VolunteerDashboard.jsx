import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'

function VolunteerDashboard({ user }) {
  const [opportunities, setOpportunities] = useState([])
  const [myApplications, setMyApplications] = useState([])
  const [message, setMessage] = useState('')

  const fetchOpportunities = async () => {
    const { data, error } = await supabase
      .from('opportunities')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error) setOpportunities(data)
  }

  const fetchMyApplications = async () => {
    const { data, error } = await supabase
      .from('applications')
      .select('opportunity_id')
      .eq('volunteer_id', user.id)

    if (!error) setMyApplications(data.map((a) => a.opportunity_id))
  }

  useEffect(() => {
    fetchOpportunities()
    fetchMyApplications()
  }, [])

  const handleApply = async (opportunityId) => {
    setMessage('')

    const { error } = await supabase.from('applications').insert({
      opportunity_id: opportunityId,
      volunteer_id: user.id,
    })

    if (error) {
      setMessage(error.message)
    } else {
      setMessage('Applied successfully!')
      fetchMyApplications()
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto' }}>
      <h2>Volunteer Opportunities</h2>
      <p>{message}</p>

      {opportunities.length === 0 && <p>No opportunities posted yet.</p>}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {opportunities.map((op) => {
          const alreadyApplied = myApplications.includes(op.id)
          return (
            <li
              key={op.id}
              style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', marginBottom: '12px' }}
            >
              <h3>{op.title}</h3>
              <p>{op.description}</p>
              <p><strong>Location:</strong> {op.location}</p>
              <p><strong>Date:</strong> {op.date}</p>
              <p><strong>Skills needed:</strong> {op.skills_needed}</p>

              <button onClick={() => handleApply(op.id)} disabled={alreadyApplied}>
                {alreadyApplied ? 'Applied ✓' : 'Apply'}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default VolunteerDashboard
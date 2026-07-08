import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'

function OrgDashboard({ user }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [location, setLocation] = useState('')
  const [date, setDate] = useState('')
  const [skillsNeeded, setSkillsNeeded] = useState('')
  const [message, setMessage] = useState('')
  const [myOpportunities, setMyOpportunities] = useState([])

  const fetchMyOpportunities = async () => {
    const { data, error } = await supabase
      .from('opportunities')
      .select('*')
      .eq('org_id', user.id)
      .order('created_at', { ascending: false })

    if (!error) setMyOpportunities(data)
  }

  useEffect(() => {
    fetchMyOpportunities()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')

    const { error } = await supabase.from('opportunities').insert({
    org_id: user.id,
    title,
    description,
    location,
    date: date === '' ? null : date,
    skills_needed: skillsNeeded,
    })

    if (error) {
      setMessage(error.message)
    } else {
      setMessage('Opportunity posted!')
      setTitle('')
      setDescription('')
      setLocation('')
      setDate('')
      setSkillsNeeded('')
      fetchMyOpportunities()
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto' }}>
      <h2>Post a Volunteer Opportunity</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div>
          <label>Location</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <div>
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div>
          <label>Skills Needed</label>
          <input
            type="text"
            value={skillsNeeded}
            onChange={(e) => setSkillsNeeded(e.target.value)}
            placeholder="e.g. teaching, gardening, first aid"
          />
        </div>

        <button type="submit">Post Opportunity</button>
      </form>

      <p>{message}</p>

      <h3>Your Posted Opportunities</h3>
      {myOpportunities.length === 0 && <p>You haven't posted any opportunities yet.</p>}
      <ul>
        {myOpportunities.map((op) => (
          <li key={op.id}>
            <strong>{op.title}</strong> — {op.location} — {op.date}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default OrgDashboard
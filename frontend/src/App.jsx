import { useState, useEffect } from 'react'
import './App.css'
import BugForm from './components/BugForm'

const API_URL = 'http://localhost:5000/api/bugs'

function App() {
  const [showForm, setShowForm] = useState(false)
  const [bugs, setBugs] = useState([])
  const [error, setError] = useState('')

  // Get bugs from MongoDB
  useEffect(() => {
    async function fetchBugs() {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Failed to fetch bugs')
        }

        const data = await response.json()
        setBugs(data)
      } catch (err) {
        setError('Could not connect to backend.')
      }
    }

    fetchBugs()
  }, [])

  // Add a new bug
  async function handleAddBug(newBug) {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newBug)
      })

      if (!response.ok) {
        throw new Error('Failed to add bug')
      }

      const savedBug = await response.json()

      setBugs(prev => [...prev, savedBug])
      setShowForm(false)
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  // Update bug status
  async function handleStatusChange(id, newStatus) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      })

      if (!response.ok) {
        throw new Error('Failed to update bug')
      }

      const updatedBug = await response.json()

      setBugs(prev =>
        prev.map(bug =>
          bug._id === id ? updatedBug : bug
        )
      )
    } catch (err) {
      setError(err.message)
    }
  }

  // Delete bug
  async function handleDeleteBug(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Failed to delete bug')
      }

      setBugs(prev => prev.filter(bug => bug._id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  const totalBugs = bugs.length

  const openBugs = bugs.filter(
    bug => bug.status === 'Open'
  ).length

  const resolvedBugs = bugs.filter(
    bug => bug.status === 'Resolved'
  ).length

  return (
    <div className="app">

      <header className="header">
        <div>
          <h1>DevTrack</h1>
          <p>Smart Bug Reporting & Tracking Platform</p>
        </div>

        <button onClick={() => setShowForm(true)}>
          + Report a Bug
        </button>
      </header>

      {error && <p>{error}</p>}

      {showForm && (
        <BugForm
          onAddBug={handleAddBug}
          onCancel={() => setShowForm(false)}
        />
      )}

      <h2 className="dashboard-title">Dashboard</h2>

      <div className="cards">

        <div className="card">
          <h3>Total Bugs</h3>
          <p>{totalBugs}</p>
        </div>

        <div className="card">
          <h3>Open Bugs</h3>
          <p>{openBugs}</p>
        </div>

        <div className="card">
          <h3>Resolved Bugs</h3>
          <p>{resolvedBugs}</p>
        </div>

      </div>

      <h2 className="dashboard-title">Reported Bugs</h2>

      {bugs.map((bug) => (
        <div className="card" key={bug._id}>
          <h3>{bug.title}</h3>
          <p>{bug.description}</p>
          <p>Priority: {bug.priority}</p>
          <p>Category: {bug.category}</p>

          <label>Status:</label>

          <select
            value={bug.status}
            onChange={(e) =>
              handleStatusChange(bug._id, e.target.value)
            }
          >
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>

          <button onClick={() => handleDeleteBug(bug._id)}>
            Delete Bug
          </button>
        </div>
      ))}

    </div>
  )
}

export default App
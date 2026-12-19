import { useEffect, useMemo, useState } from 'react'
import './App.css'
import BugForm from './components/BugForm'

const API_URL = 'http://localhost:5000/api/bugs'
const STATUSES = ['Open', 'In Progress', 'Resolved']
const CATEGORIES = ['All categories', 'UI', 'Backend', 'Database', 'Security']

function Icon({ name, size = 18 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    bug: <><path d="M12 8a4 4 0 0 0-4 4v5a4 4 0 0 0 8 0v-5a4 4 0 0 0-4-4Z" /><path d="M8 13H4m16 0h-4M8 17H4m16 0h-4M9 8 7 5m8 3 2-3M12 8V5" /></>,
    chart: <><path d="M4 19V5m0 14h17" /><path d="m7 15 4-4 3 2 6-7" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    arrow: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
    trash: <><path d="M4 7h16m-10 4v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  }

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

function StatusBadge({ status }) {
  const variant = status.toLowerCase().replaceAll(' ', '-')
  return <span className={`badge status-badge status-${variant}`}><span className="badge-dot" />{status}</span>
}

function PriorityBadge({ priority }) {
  return <span className={`badge priority-badge priority-${priority.toLowerCase()}`}>{priority}</span>
}

function App() {
  const [showForm, setShowForm] = useState(false)
  const [bugs, setBugs] = useState([])
  const [error, setError] = useState('')
  const [systemStatus, setSystemStatus] = useState('Checking...')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All categories')

  useEffect(() => {
    async function fetchBugs() {
      try {
        const response = await fetch(API_URL)
        if (!response.ok) throw new Error('Failed to fetch bugs')
        setBugs(await response.json())
      } catch {
        setError('Could not connect to backend.')
        setSystemStatus('Connection unavailable')
      }
    }

    fetchBugs()
  }, [])

  async function handleAddBug(newBug) {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBug),
      })
      if (!response.ok) throw new Error('Failed to fetch bugs')

      setBugs(await response.json())
      setSystemStatus('System operational')

      const savedBug = await response.json()
      setBugs((previous) => [...previous, savedBug])
      setShowForm(false)
      setError('')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function handleStatusChange(id, newStatus) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      if (!response.ok) throw new Error('Failed to update bug')

      const updatedBug = await response.json()
      setBugs((previous) => previous.map((bug) => (bug._id === id ? updatedBug : bug)))
      setError('')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function handleDeleteBug(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Failed to delete bug')

      setBugs((previous) => previous.filter((bug) => bug._id !== id))
      setError('')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const counts = {
    total: bugs.length,
    open: bugs.filter((bug) => bug.status === 'Open').length,
    progress: bugs.filter((bug) => bug.status === 'In Progress').length,
    resolved: bugs.filter((bug) => bug.status === 'Resolved').length,
  }

  const filteredBugs = useMemo(() => {
    const query = search.trim().toLowerCase()
    return bugs.filter((bug) => {
      const matchesCategory = category === 'All categories' || bug.category === category
      const matchesSearch = !query || [bug.title, bug.description, bug.category]
        .some((value) => value?.toLowerCase().includes(query))
      return matchesCategory && matchesSearch
    })
  }, [bugs, category, search])

  const stats = [
    { label: 'Total bugs', value: counts.total, icon: 'bug', style: 'violet', note: 'Across all categories' },
    { label: 'Open', value: counts.open, icon: 'grid', style: 'blue', note: 'Awaiting attention' },
    { label: 'In progress', value: counts.progress, icon: 'chart', style: 'amber', note: 'Currently being fixed' },
    { label: 'Resolved', value: counts.resolved, icon: 'shield', style: 'green', note: 'Successfully closed' },
  ]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#dashboard" aria-label="DevTrack dashboard">
          <span className="brand-mark"><Icon name="bug" size={22} /></span>
          <span className="brand-name">devtrack<span>.</span></span>
        </a>

        <div className="workspace-switcher">
          <div className="workspace-avatar">D</div>
          <div className="workspace-copy"><strong>DevTrack workspace</strong><span>Free plan</span></div>
          <span className="switcher-chevron">⌄</span>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-item active" href="#dashboard"><Icon name="grid" /><span>Overview</span></a>
          <a className="nav-item" href="#recent-bugs"><Icon name="bug" /><span>Bug tracker</span><span className="nav-count">{bugs.length}</span></a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-glow"><Icon name="shield" size={19} /></div>
            <strong>Stay on top of it</strong>
            <p>Keep your team aligned and ship with confidence.</p>
            <a href="#recent-bugs">View reports <Icon name="arrow" size={14} /></a>
          </div>
          <div className="profile">
            <div className="profile-avatar">DM</div>
            <div className="profile-copy"><strong>DevTrack Member</strong><span>Workspace admin</span></div>
            <button className="more-button" type="button" aria-label="Profile options">···</button>
          </div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>Overview</strong></div>
          <div className="topbar-right">
            <span className="live-indicator">
              <span />
              {systemStatus}
            </span>            <div className="topbar-avatar" aria-label="DevTrack Member">DM</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> BUG MANAGEMENT</div>
              <h1>Good morning <span className="wave">✦</span></h1>
              <p className="page-subtitle">Here’s what’s happening with your project today.</p>
            </div>
            <button className="primary-button" type="button" onClick={() => setShowForm(true)}>
              <Icon name="plus" size={17} /> Report a bug
            </button>
          </section>

          {error && <div className="error-banner" role="alert">{error}</div>}

          <section className="stats-grid" aria-label="Bug statistics">
            {stats.map((stat, index) => (
              <article className={`stat-card stat-${stat.style}`} key={stat.label} style={{ animationDelay: `${index * 70}ms` }}>
                <div className="stat-top">
                  <span className="stat-label">{stat.label}</span>
                  <span className="stat-icon"><Icon name={stat.icon} size={19} /></span>
                </div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-note"><span className="stat-note-dot" />{stat.note}</div>
                <div className="stat-decoration" />
              </article>
            ))}
          </section>

          <section className="bugs-section" id="recent-bugs">
            <div className="section-heading">
              <div>
                <div className="section-title-row"><h2>Recent bugs</h2><span className="section-count">{filteredBugs.length}</span></div>
                <p>Track and manage reported issues across your project.</p>
              </div>
              <button className="secondary-button" type="button" onClick={() => setShowForm(true)}>
                <Icon name="plus" size={16} /> New report
              </button>
            </div>

            <div className="table-toolbar">
              <label className="search-field">
                <Icon name="search" size={17} />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search bugs..." aria-label="Search bugs" />
                <kbd>/</kbd>
              </label>
              <label className="filter-field">
                <span className="filter-label">Category</span>
                <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
                  {CATEGORIES.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>

            <div className="table-wrap">
              <table className="bugs-table">
                <thead>
                  <tr><th>BUG</th><th>CATEGORY</th><th>PRIORITY</th><th>STATUS</th><th>REPORTED</th><th aria-label="Actions" /></tr>
                </thead>
                <tbody>
                  {filteredBugs.map((bug) => (
                    <tr key={bug._id}>
                      <td>
                        <div className="bug-name-cell">
                          <span className="bug-row-icon"><Icon name="bug" size={16} /></span>
                          <span className="bug-text"><strong>{bug.title}</strong><small>{bug.description}</small></span>
                        </div>
                      </td>
                      <td><span className="category-label"><span className={`category-dot category-${bug.category.toLowerCase()}`} />{bug.category}</span></td>
                      <td><PriorityBadge priority={bug.priority} /></td>
                      <td>
                        <div className="status-control">
                          <StatusBadge status={bug.status} />
                          <select value={bug.status} onChange={(event) => handleStatusChange(bug._id, event.target.value)} aria-label={`Update status for ${bug.title}`}>
                            {STATUSES.map((status) => <option key={status}>{status}</option>)}
                          </select>
                        </div>
                      </td>
                      <td><span className="reported-date">{bug.createdAt ? new Date(bug.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Just now'}</span></td>
                      <td><button className="delete-button" type="button" onClick={() => handleDeleteBug(bug._id)} aria-label={`Delete ${bug.title}`}><Icon name="trash" size={17} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredBugs.length === 0 && (
                <div className="empty-state">
                  <span className="empty-icon"><Icon name="bug" size={22} /></span>
                  <strong>{bugs.length === 0 ? 'No bug reports yet' : 'No matching bugs'}</strong>
                  <p>{bugs.length === 0 ? 'Your project is looking clear. Report an issue when one comes up.' : 'Try a different search or category filter.'}</p>
                  {bugs.length === 0 && <button className="text-button" type="button" onClick={() => setShowForm(true)}>Create your first report <Icon name="arrow" size={15} /></button>}
                </div>
              )}
              {filteredBugs.length > 0 && <div className="table-footer"><span>Showing <strong>{filteredBugs.length}</strong> of <strong>{bugs.length}</strong> bug reports</span><span className="table-footer-live"><span /> Live data</span></div>}
            </div>
          </section>

          <footer className="page-footer"><span>© 2025 DevTrack</span><span>Built for better shipping <span className="footer-heart">✦</span></span></footer>
        </div>
      </main>

      {showForm && <BugForm onAddBug={handleAddBug} onCancel={() => setShowForm(false)} />}
    </div>
  )
}

export default App

import { useEffect, useState } from 'react'

function BugForm({ onAddBug, onCancel }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [category, setCategory] = useState('UI')

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onCancel])

  function handleSubmit(event) {
    event.preventDefault()
    onAddBug({ title, description, priority, category, status: 'Open' })
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onCancel()
    }}>
      <section className="bug-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-top-accent" />
        <div className="modal-heading">
          <div className="modal-icon"><span>+</span></div>
          <button className="modal-close" type="button" onClick={onCancel} aria-label="Close dialog">×</button>
          <div className="modal-kicker">NEW ISSUE</div>
          <h2 id="modal-title">Report a bug</h2>
          <p>Give your team the details they need to get it fixed.</p>
        </div>

        <form className="bug-form" onSubmit={handleSubmit}>
          <label htmlFor="bug-title">Bug title</label>
          <input id="bug-title" type="text" placeholder="e.g. Login button is unresponsive" value={title} onChange={(event) => setTitle(event.target.value)} required autoFocus />

          <label htmlFor="bug-description">Description</label>
          <textarea id="bug-description" placeholder="What happened? Include steps to reproduce if you can..." value={description} onChange={(event) => setDescription(event.target.value)} required rows="4" />

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="bug-priority">Priority</label>
              <select id="bug-priority" value={priority} onChange={(event) => setPriority(event.target.value)}>
                <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="bug-category">Category</label>
              <select id="bug-category" value={category} onChange={(event) => setCategory(event.target.value)}>
                <option>UI</option><option>Backend</option><option>Database</option><option>Security</option>
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button className="modal-cancel" type="button" onClick={onCancel}>Cancel</button>
            <button className="primary-button modal-submit" type="submit"><span>Submit report</span><span className="submit-arrow">↗</span></button>
          </div>
          <p className="modal-footnote"><span className="required-dot" /> Required fields will be shared with your workspace.</p>
        </form>
      </section>
    </div>
  )
}

export default BugForm

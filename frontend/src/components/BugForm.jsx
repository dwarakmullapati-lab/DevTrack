import { useState } from 'react'

function BugForm({ onAddBug, onCancel }) {

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [priority, setPriority] = useState('Medium')
    const [category, setCategory] = useState('UI')

    function handleSubmit(e) {
        e.preventDefault()

        const newBug = {
            id: Date.now(),
            title,
            description,
            priority,
            category,
            status: 'Open'
        }

        if (onAddBug) {
            onAddBug(newBug)
        }

        setTitle('')
        setDescription('')
        setPriority('Medium')
        setCategory('UI')
    }

    return (
        <div className="bug-form">

            <h2>Report a New Bug</h2>

            <form onSubmit={handleSubmit}>

                <label>Bug Title</label>
                <input
                    type="text"
                    placeholder="Enter bug title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <label>Description</label>
                <textarea
                    placeholder="Describe the bug"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <label>Priority</label>
                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                </select>

                <label>Category</label>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option>UI</option>
                    <option>Backend</option>
                    <option>Database</option>
                    <option>Security</option>
                </select>

                <button type="submit">Submit Bug</button>

                <button type="button" onClick={onCancel}>
                    Cancel
                </button>

            </form>
        </div>
    )
}

export default BugForm
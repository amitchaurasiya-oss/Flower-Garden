import { useState } from 'react'
import './GardenEntry.css'

export default function GardenEntry({ onEnter }) {
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function enterGarden(event) {
    event.preventDefault()
    if (saving) return

    const name = username.trim()
    if (!name) {
      setError('Enter your name to continue.')
      return
    }

    setError('')
    setSaving(true)
    try {
      const { saveVisitor } = await import('../guestbook')
      const savedName = await saveVisitor(name)
      onEnter(savedName)
    } catch {
      setError('We couldn’t save your name. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="garden-entry">
      <div className="garden-entry-card">
        <section className="garden-entry-content" aria-labelledby="garden-entry-title">
          <h1 id="garden-entry-title">Her Garden</h1>
          <p className="garden-entry-intro" id="garden-entry-intro">
            Leave your name in the guestbook to enter.
          </p>
          <form onSubmit={enterGarden}>
            <label htmlFor="garden-username">Your name</label>
            <input
              id="garden-username"
              name="username"
              autoComplete="given-name"
              maxLength={60}
              required
              readOnly={saving}
              aria-describedby={error ? 'garden-entry-intro garden-entry-error' : 'garden-entry-intro'}
              value={username}
              onChange={(event) => {
                setUsername(event.target.value)
                setError('')
              }}
            />
            {error && <p className="garden-entry-error" id="garden-entry-error" role="alert">{error}</p>}
            <button type="submit" disabled={saving} aria-busy={saving}>
              {saving ? 'Opening the garden…' : 'Enter the garden'}
            </button>
          </form>
        </section>
        <div className="garden-entry-art" aria-hidden="true">
          <div className="garden-entry-flower" />
        </div>
      </div>
    </main>
  )
}

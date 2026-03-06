import { useState } from 'react'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001'

function App() {
  const [status, setStatus] = useState('')

  async function testConnection() {
    setStatus('Connecting...')
    try {
      const res = await fetch(`${BACKEND_URL}/api/ping`)
      const data = await res.json()
      setStatus(`Backend says: ${data}`)
    } catch (err) {
      setStatus('Could not reach backend. Is it running?')
    }
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Parent Activity Finder</h1>
      <p>Milestone 1 — connection test</p>
      <button onClick={testConnection} style={{ padding: '0.5rem 1.5rem', fontSize: '1rem' }}>
        Test Backend Connection
      </button>
      {status && <p style={{ marginTop: '1rem', fontWeight: 'bold' }}>{status}</p>}
    </div>
  )
}

export default App

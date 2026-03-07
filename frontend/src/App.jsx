import { useState } from 'react'
import SearchForm from './components/SearchForm'

export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001'

function App() {
  const [loading, setLoading] = useState(false)

  function handleSubmit(formData) {
    // Milestone 3 will wire this up to the real API
    console.log('Form submitted:', formData)
    setLoading(true)
    setTimeout(() => setLoading(false), 1500) // temporary placeholder
  }

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #f0f0ff 0%, #faf5ff 50%, #eff6ff 100%)' }}>
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-2xl mx-auto px-8 sm:px-12 py-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-lg shadow-lg shadow-indigo-200 flex-shrink-0">
            🗺️
          </div>
          <p className="text-xl font-black text-gray-900 tracking-tight">ActivityFinder</p>
        </div>
      </header>

      {/* Hero */}
      <div className="relative overflow-hidden pt-14 pb-20 px-8 sm:px-12"
        style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 60%, #9333ea 100%)' }}>
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-10 bg-white -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10 bg-white translate-x-1/3 translate-y-1/3" />
        <div className="relative max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300 mb-3">
            Activities within 50 miles of you
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 leading-tight">
            Find your next<br/>family adventure
          </h2>
          <p className="text-indigo-200 text-sm leading-relaxed max-w-sm">
            Answer a few quick questions and we'll find 5 great things to do near you.
          </p>
        </div>
      </div>

      {/* Form card */}
      <main className="max-w-2xl mx-auto px-5 sm:px-8 -mt-8 pb-16">
        <div className="bg-white rounded-3xl shadow-xl shadow-indigo-100 overflow-hidden">
          <SearchForm onSubmit={handleSubmit} loading={loading} />
        </div>
      </main>

      <footer className="text-center text-xs text-indigo-300 pb-8">
        © 2026 ActivityFinder · Built for busy parents
      </footer>
    </div>
  )
}

export default App

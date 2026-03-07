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
      <header className="bg-white/80 backdrop-blur border-b border-indigo-50 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-5 py-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-base shadow-md shadow-indigo-200">
            🗺️
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900 leading-none tracking-tight">ActivityFinder</p>
            <p className="text-xs text-indigo-400 font-medium">Adventures for your kids, near you</p>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="relative overflow-hidden text-center pt-12 pb-16 px-4"
        style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 60%, #9333ea 100%)' }}>
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-64 h-64 rounded-full opacity-10 bg-white -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10 bg-white translate-x-1/3 translate-y-1/3" />
        <div className="relative">
          <span className="inline-block bg-white/20 text-white/90 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Within 50 miles · Powered by AI
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-3 leading-tight">
            Find your next<br/>family adventure
          </h2>
          <p className="text-indigo-200 text-sm max-w-xs mx-auto leading-relaxed">
            Answer a few quick questions and we'll find 5 great activities near you.
          </p>
        </div>
      </div>

      {/* Form card — overlaps the hero slightly */}
      <main className="max-w-2xl mx-auto px-5 sm:px-8 -mt-6 pb-16">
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

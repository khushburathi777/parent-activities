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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center text-white text-lg">🗺️</div>
          <div>
            <p className="text-base font-bold text-gray-900 leading-none">ActivityFinder</p>
            <p className="text-xs text-gray-400">Adventures for your kids, near you</p>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="bg-gradient-to-br from-orange-500 to-amber-400 text-white text-center py-12 px-4">
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-100 mb-2">Within 50 miles of you</p>
        <h2 className="text-4xl font-bold mb-3">Find the perfect family activity</h2>
        <p className="text-orange-100 text-sm max-w-sm mx-auto leading-relaxed">
          Answer 5 quick questions and we'll find great things to do near you — powered by live search.
        </p>
      </div>

      {/* Form */}
      <main className="max-w-2xl mx-auto px-4 py-8 space-y-0">
        <SearchForm onSubmit={handleSubmit} loading={loading} />
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-400 py-8">
        © 2026 ActivityFinder · Built for busy parents
      </footer>
    </div>
  )
}

export default App

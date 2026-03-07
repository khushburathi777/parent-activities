import { useState, useRef } from 'react'
import SearchForm from './components/SearchForm'
import ResultsList from './components/ResultsList'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001'

function App() {
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [activities, setActivities] = useState([])
  const [page, setPage] = useState(1)
  const [error, setError] = useState('')
  const [lastForm, setLastForm] = useState(null)
  const resultsRef = useRef(null)

  async function fetchActivities(formData, pageNum, append = false) {
    try {
      const res = await fetch(`${BACKEND_URL}/api/find-activities`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, page: pageNum }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong.')
      if (append) {
        setActivities(prev => [...prev, ...data.activities])
      } else {
        setActivities(data.activities)
        setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    }
  }

  async function handleSubmit(formData) {
    setError('')
    setActivities([])
    setPage(1)
    setLastForm(formData)
    setLoading(true)
    await fetchActivities(formData, 1, false)
    setLoading(false)
  }

  async function handleSeeMore() {
    if (!lastForm) return
    const nextPage = page + 1
    setPage(nextPage)
    setLoadingMore(true)
    await fetchActivities(lastForm, nextPage, true)
    setLoadingMore(false)
  }

  function handleSearchAgain() {
    setActivities([])
    setError('')
    setPage(1)
    setLastForm(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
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
      <div className="relative overflow-hidden flex items-center justify-center text-center px-4 py-20"
        style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 60%, #9333ea 100%)' }}>
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-10 bg-white -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10 bg-white translate-x-1/3 translate-y-1/3" />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300 mb-4">
            Activities within 50 miles of you
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
            Find your next<br/>family adventure
          </h2>
        </div>
      </div>

      {/* Form card */}
      <main className="max-w-2xl mx-auto px-5 sm:px-8 -mt-8 pb-16">
        <div className="bg-white rounded-3xl shadow-xl shadow-indigo-100 overflow-hidden">
          <SearchForm onSubmit={handleSubmit} loading={loading} />
        </div>

        {/* Error */}
        {error && (
          <div className="mt-6 bg-red-50 border border-red-200 text-red-600 rounded-2xl px-6 py-4 text-sm">
            {error}
          </div>
        )}

        {/* Results */}
        {activities.length > 0 && (
          <div ref={resultsRef} className="mt-8">
            <ResultsList
              activities={activities}
              onSeeMore={handleSeeMore}
              loadingMore={loadingMore}
              onSearchAgain={handleSearchAgain}
            />
          </div>
        )}
      </main>

      <footer className="text-center text-xs text-indigo-300 pb-8">
        © 2026 ActivityFinder · Built for busy parents
      </footer>
    </div>
  )
}

export default App

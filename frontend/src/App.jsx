import { useState } from 'react'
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
  const [hasSearched, setHasSearched] = useState(false)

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
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    }
  }

  async function handleSubmit(formData) {
    setError('')
    setPage(1)
    setLastForm(formData)
    setHasSearched(true)
    setLoading(true)
    await fetchActivities(formData, 1, false)
    setLoading(false)
  }

  async function handleSeeMore() {
    if (!lastForm) return
    const nextPage = page + 1
    setPage(nextPage)
    setLoadingMore(true)
    const shownNames = activities.map(a => a.name)
    await fetchActivities({ ...lastForm, excludeNames: shownNames }, nextPage, true)
    setLoadingMore(false)
  }

  function handleSearchAgain() {
    setActivities([])
    setError('')
    setPage(1)
    setLastForm(null)
    setHasSearched(false)
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#F4F9FE' }}>

      {/* ── Fixed header — never moves ── */}
      <header className="flex-shrink-0 sticky top-0 bg-white border-b z-50"
        style={{ borderColor: '#dbeafe', boxShadow: '0 1px 8px rgba(96,165,250,0.08)' }}>
        <div className="px-8 lg:px-16 py-4 flex items-center justify-between" style={{ maxWidth: '1600px', margin: '0 auto' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white text-lg flex-shrink-0"
              style={{ background: '#4A90E2', boxShadow: '0 4px 14px rgba(74,144,226,0.3)' }}>
              🗺️
            </div>
            <div>
              <p className="text-base font-black text-gray-900 leading-none tracking-tight">ActivityFinder</p>
              <p className="text-xs text-gray-400 mt-0.5">Discover perfect activities for your family</p>
            </div>
          </div>
          {hasSearched && (
            <button onClick={handleSearchAgain}
              className="text-sm font-semibold text-blue-400 hover:text-blue-600 transition">
              ← New Search
            </button>
          )}
        </div>
      </header>

      {/* ── Full-width hero — always visible ── */}
      <div className="flex-shrink-0 flex items-center justify-center text-center px-8 py-20"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(235,245,251,0.7) 0%, rgba(74,144,226,0.4) 100%), url('https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1600&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 40%',
            backgroundColor: '#EBF5FB',
            minHeight: '200px',
          }}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#1e3a5f' }}>
              Activities within 50 miles of you
            </p>
            <h1 className="text-4xl sm:text-5xl font-black leading-tight text-center" style={{ color: '#0f2a47' }}>
              Find your next family adventure
            </h1>
            <p className="text-base mt-3 leading-relaxed text-center w-full" style={{ color: '#1e3a5f' }}>
              Personalized activity ideas for your kids — real events, near you.
            </p>
          </div>
        </div>

      {/* ── Body — always two columns ── */}
      <div className="flex-1 flex overflow-hidden">
        <div className="flex gap-8 w-full px-8 lg:px-16 py-8 overflow-hidden"
          style={{ maxWidth: '1600px', margin: '0 auto', width: '100%' }}>

          {/* Left: form — fixed height, fills viewport */}
          <aside className="w-[600px] flex-shrink-0 overflow-y-auto"
            style={{ height: 'calc(100vh - 270px)' }}>
            <SearchForm onSubmit={handleSubmit} loading={loading} />
            <p className="text-center text-xs text-blue-300 mt-4 pb-4">
              © 2026 ActivityFinder · Built for busy parents
            </p>
          </aside>

          {/* Right: results panel — scrollable independently */}
          <div className="flex-1 min-w-0 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 270px)' }}>

            {!hasSearched && !loading && (
              <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
                  Fill in your preferences and hit <strong className="text-blue-400">Find Activities</strong> — we'll search the web for real events happening near you this weekend.
                </p>
              </div>
            )}

            {loading && (
              <div className="flex flex-col items-center justify-center h-full py-24">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: '#4A90E2', boxShadow: '0 8px 24px rgba(74,144,226,0.3)' }}>
                  <svg className="animate-spin h-7 w-7 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                </div>
                <p className="text-base font-bold text-gray-700">Searching the web for weekend activities…</p>
                <p className="text-sm text-gray-400 mt-1">Checking live events — this can take up to 60 seconds</p>
              </div>
            )}

            {error && (
              <div className="mx-2 mb-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl px-6 py-4 text-sm">{error}</div>
            )}

            {!loading && hasSearched && activities.length > 0 && (
              <ResultsList
                activities={activities}
                onSeeMore={handleSeeMore}
                loadingMore={loadingMore}
                onSearchAgain={handleSearchAgain}
              />
            )}

          </div>
        </div>
      </div>
    </div>
  )
}

export default App

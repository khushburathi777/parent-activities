import ActivityCard from './ActivityCard'

export default function ResultsList({ activities, onSeeMore, loadingMore, onSearchAgain }) {
  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Top Recommendations</h2>
          <p className="text-sm text-gray-400 mt-1">Perfect matches for your family</p>
        </div>
        <div className="text-right flex-shrink-0 ml-4 mt-1">
          <p className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">Sorted by relevance</p>
          <button onClick={onSearchAgain}
            className="text-sm font-semibold transition" style={{ color: '#4A90E2' }}>
            ← New Search
          </button>
        </div>
      </div>

      {/* Activity cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {activities.map((activity, i) => (
          <ActivityCard key={`${activity.name}-${i}`} activity={activity} index={i} />
        ))}
      </div>

      {/* See More */}
      <div className="mt-8 text-center pb-8">
        <button onClick={onSeeMore} disabled={loadingMore}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl text-sm font-bold text-white transition-all active:scale-95 disabled:opacity-60"
          style={{ background: '#4A90E2', boxShadow: '0 4px 20px rgba(74,144,226,0.3)' }}>
          {loadingMore ? (
            <>
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              Loading more...
            </>
          ) : 'See more activities'}
        </button>
        <p className="text-xs text-gray-300 mt-3">Verify details before visiting — venues may have changed hours</p>
      </div>
    </div>
  )
}

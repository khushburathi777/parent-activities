import ActivityCard from './ActivityCard'

export default function ResultsList({ activities, onSeeMore, loadingMore, onSearchAgain }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-black text-gray-900">
          {activities.length} activit{activities.length === 1 ? 'y' : 'ies'} found
        </h3>
        <button onClick={onSearchAgain}
          className="text-sm font-semibold text-indigo-500 hover:text-indigo-700 transition">
          ← Search again
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity, i) => (
          <ActivityCard key={`${activity.name}-${i}`} activity={activity} index={i} />
        ))}
      </div>

      {/* See More */}
      <div className="mt-6 text-center">
        <button onClick={onSeeMore} disabled={loadingMore}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl text-sm font-bold text-white transition-all active:scale-95 disabled:opacity-60 shadow-lg shadow-indigo-200"
          style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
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
      </div>
    </div>
  )
}

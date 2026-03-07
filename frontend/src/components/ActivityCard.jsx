export default function ActivityCard({ activity, index }) {
  const { name, description, whyItMatches, estimatedCost, distanceMiles, websiteUrl, mismatches = [] } = activity

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-indigo-50 overflow-hidden">
      {/* Card header */}
      <div className="px-6 pt-6 pb-4">
        <div className="flex items-start justify-between gap-4 mb-3">
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">#{index + 1}</span>
          <div className="flex gap-2 flex-shrink-0">
            {estimatedCost && (
              <span className="text-xs font-semibold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">
                {estimatedCost}
              </span>
            )}
            {distanceMiles && (
              <span className="text-xs font-semibold bg-violet-50 text-violet-600 px-3 py-1 rounded-full">
                📍 {distanceMiles}
              </span>
            )}
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2">{name}</h3>
        <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
      </div>

      {/* Why it matches */}
      {whyItMatches && (
        <div className="mx-6 mb-4 bg-indigo-50 rounded-xl px-4 py-3">
          <p className="text-xs font-semibold text-indigo-500">✓ {whyItMatches}</p>
        </div>
      )}

      {/* Mismatch warnings */}
      {mismatches.length > 0 && (
        <div className="mx-6 mb-4 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3">
          <p className="text-xs font-bold text-amber-600 mb-1">Heads up</p>
          {mismatches.map((m, i) => (
            <p key={i} className="text-xs text-amber-600">• {m}</p>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="px-6 pb-6">
        {websiteUrl && websiteUrl.startsWith('http') && (
          <a href={websiteUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition">
            Visit website →
          </a>
        )}
      </div>
    </div>
  )
}

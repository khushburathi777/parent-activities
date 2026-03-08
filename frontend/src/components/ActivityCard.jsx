const BLUE = '#4A90E2'
const clip = (str, max) => str && str.length > max ? str.slice(0, max).trimEnd() + '…' : str

export default function ActivityCard({ activity, index }) {
  const { name, description, whyItMatches, ageNote, estimatedCost, distanceMiles, websiteUrl, mismatches = [] } = activity

  const shortDesc = description ? description.split(/\.\s+/)[0].replace(/\.$/, '') + '.' : ''
  const shortDistance = distanceMiles ? distanceMiles.replace(/\s*[\(\[].*/, '').trim() : null
  const shortCost = estimatedCost ? clip(estimatedCost.replace(/\s*[\(\[].*/, '').trim(), 18) : null

  return (
    <div className="bg-white rounded-xl overflow-hidden"
      style={{ border: '1px solid #AED6F1', boxShadow: '0 1px 4px rgba(74,144,226,0.08)' }}>
      <div className="flex">

        {/* Rank strip */}
        <div className="w-10 flex-shrink-0 flex items-start justify-center pt-4" style={{ background: BLUE }}>
          <span className="text-white font-black text-xs">#{index + 1}</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 px-5 py-4 space-y-1.5">

          {websiteUrl && websiteUrl.startsWith('http') ? (
            <a href={websiteUrl} target="_blank" rel="noopener noreferrer"
              className="block text-sm font-bold hover:underline leading-snug"
              style={{ color: BLUE }}>
              {name}
            </a>
          ) : (
            <p className="text-sm font-bold leading-snug" style={{ color: BLUE }}>{name}</p>
          )}

          {(shortCost || shortDistance) && (
            <p className="text-xs text-gray-400 leading-none">
              {[shortCost && `💰 ${shortCost}`, shortDistance && `📍 ${shortDistance}`].filter(Boolean).join('  ·  ')}
            </p>
          )}

          {ageNote && (
            <p className="text-xs text-gray-400 leading-relaxed">👶 {ageNote}</p>
          )}

          {shortDesc && (
            <p className="text-xs text-gray-600 leading-relaxed">{shortDesc}</p>
          )}

          {(whyItMatches || mismatches.length > 0) && (
            <p className="text-xs leading-relaxed">
              {whyItMatches && <span style={{ color: '#16a34a' }}>✓ {whyItMatches}</span>}
              {whyItMatches && mismatches.length > 0 && <span className="text-gray-300">  ·  </span>}
              {mismatches.length > 0 && <span style={{ color: '#d97706' }}>⚠ {mismatches[0]}</span>}
            </p>
          )}

        </div>
      </div>
    </div>
  )
}

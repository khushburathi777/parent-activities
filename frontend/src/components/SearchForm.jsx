import { useState } from 'react'

const INTERESTS = [
  { label: 'Outdoor', icon: '🌿' },
  { label: 'Arts & Crafts', icon: '🎨' },
  { label: 'Sports', icon: '⚽' },
  { label: 'Science', icon: '🔬' },
  { label: 'Music', icon: '🎵' },
  { label: 'Animals', icon: '🐾' },
  { label: 'Water', icon: '🏊' },
  { label: 'History', icon: '🏛️' },
  { label: 'Food', icon: '🍕' },
  { label: 'Nature', icon: '🌳' },
  { label: 'Technology', icon: '💻' },
  { label: 'Reading', icon: '📚' },
]

const BLUE = '#4A90E2'
const BLUE_LIGHT = '#EBF5FB'
const BLUE_BORDER = '#AED6F1'

const defaultForm = {
  location: '',
  ages: '',
  interests: [],
  schedule: 'Weekends',
  activityType: 'Quick outing',
  budget: 'Free',
  indoorOutdoor: 'Either',
}

const STORAGE_KEY = 'activityfinder_form'

function loadSaved() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? { ...defaultForm, ...JSON.parse(saved) } : defaultForm
  } catch {
    return defaultForm
  }
}

function Card({ children }) {
  return <div className="px-2 py-2">{children}</div>
}

function Segment({ options, value, onChange }) {
  return (
    <div className="flex w-full rounded-xl overflow-hidden" style={{ border: `1px solid ${BLUE_BORDER}` }}>
      {options.map((opt, i) => {
        const selected = value === opt
        return (
          <button key={opt} type="button" onClick={() => onChange(opt)}
            className="flex-1 py-2.5 text-sm font-medium transition-all"
            style={{
              borderLeft: i > 0 ? `1px solid ${BLUE_BORDER}` : 'none',
              background: selected ? BLUE : BLUE_LIGHT,
              color: selected ? '#fff' : BLUE,
            }}>
            {opt}
          </button>
        )
      })}
    </div>
  )
}

export default function SearchForm({ onSubmit, loading }) {
  const [form, setForm] = useState(loadSaved)
  const [errors, setErrors] = useState({})
  const [locating, setLocating] = useState(false)

  function setField(name, value) {
    setForm(prev => {
      const next = { ...prev, [name]: value }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }))
  }

  function toggleInterest(label) {
    setForm(prev => {
      const already = prev.interests.includes(label)
      const interests = already
        ? prev.interests.filter(i => i !== label)
        : [...prev.interests, label]
      const next = { ...prev, interests }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
    if (errors.interests) setErrors(prev => ({ ...prev, interests: null }))
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      alert('Your browser does not support location detection. Please enter your location manually.')
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          )
          const data = await res.json()
          const city = data.address.city || data.address.town || data.address.village || ''
          const state = data.address.state || ''
          const location = [city, state].filter(Boolean).join(', ')
          setField('location', location || `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`)
        } catch {
          setField('location', `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`)
        }
        setLocating(false)
      },
      () => {
        alert('Location access denied. Please enter your location manually.')
        setLocating(false)
      }
    )
  }

  function validate() {
    const newErrors = {}
    if (!form.location.trim()) newErrors.location = 'Please enter your location.'
    if (form.interests.length === 0) newErrors.interests = 'Please select at least one interest.'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (validate()) onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col justify-between" style={{ minHeight: 'calc(100vh - 290px)' }}>

      {/* ── Intro ── */}
      <p className="text-base font-bold text-gray-700 text-center px-2 pt-1">
        Answer a few quick questions and we'll find 5 great things to do near you.
      </p>

      {/* ── Location ── */}
      <Card>
        <label className="block text-base font-black text-gray-900 mb-3">Where are you?</label>
        <input
          type="text"
          value={form.location}
          onChange={e => setField('location', e.target.value)}
          placeholder="City, state or ZIP code"
          className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none transition"
          style={{
            borderColor: errors.location ? '#fca5a5' : BLUE_BORDER,
            background: errors.location ? '#fef2f2' : '#fff',
            outline: 'none',
          }}
          onFocus={e => e.target.style.boxShadow = `0 0 0 2px ${BLUE_BORDER}`}
          onBlur={e => e.target.style.boxShadow = 'none'}
        />
        <button type="button" onClick={useMyLocation} disabled={locating}
          className="mt-2 w-full rounded-xl px-4 py-2.5 text-sm font-medium transition disabled:opacity-50"
          style={{ background: BLUE_LIGHT, color: BLUE, border: `1px solid ${BLUE_BORDER}` }}>
          {locating ? '⏳ Locating...' : '📍 Use my location'}
        </button>
        {errors.location && <p className="text-red-500 text-xs mt-2">{errors.location}</p>}
      </Card>

      {/* ── Ages ── */}
      <Card>
        <label className="block text-base font-black text-gray-900 mb-3">Ages of your kids</label>
        <input
          type="text"
          value={form.ages}
          onChange={e => setField('ages', e.target.value)}
          placeholder="e.g. 5, 8, 12"
          className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none transition"
          style={{ borderColor: BLUE_BORDER, background: '#fff' }}
          onFocus={e => e.target.style.boxShadow = `0 0 0 2px ${BLUE_BORDER}`}
          onBlur={e => e.target.style.boxShadow = 'none'}
        />
        <p className="text-xs text-gray-400 mt-2">Separate multiple ages with a comma</p>
      </Card>

      {/* ── Interests ── */}
      <Card>
        <label className="block text-base font-black text-gray-900 mb-4">What do they love?</label>
        <div className="grid grid-cols-3 gap-2">
          {INTERESTS.map(({ label, icon }) => {
            const selected = form.interests.includes(label)
            return (
              <button key={label} type="button" onClick={() => toggleInterest(label)}
                className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all"
                style={{
                  background: selected ? BLUE : BLUE_LIGHT,
                  color: selected ? '#fff' : BLUE,
                  border: `1px solid ${selected ? BLUE : BLUE_BORDER}`,
                }}>
                <span>{icon}</span>
                <span>{label}</span>
              </button>
            )
          })}
        </div>
        {errors.interests && <p className="text-red-500 text-xs mt-3">{errors.interests}</p>}
      </Card>

      {/* ── When ── */}
      <Card>
        <label className="block text-base font-black text-gray-900 mb-4">When?</label>
        <Segment options={['Weekdays', 'Weekends', 'Both']} value={form.schedule} onChange={v => setField('schedule', v)} />
      </Card>

      {/* ── Preferences ── */}
      <Card>
        <label className="block text-base font-black text-gray-900 mb-5">Your preferences</label>
        <div className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: BLUE }}>Activity type</p>
            <Segment options={['Quick outing', 'Overnight', 'Multi-day trip']} value={form.activityType} onChange={v => setField('activityType', v)} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: BLUE }}>Budget</p>
            <Segment options={['Free', 'Under $20', 'Moderate', 'Any']} value={form.budget} onChange={v => setField('budget', v)} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: BLUE }}>Setting</p>
            <Segment options={['Indoor', 'Outdoor', 'Either']} value={form.indoorOutdoor} onChange={v => setField('indoorOutdoor', v)} />
          </div>
        </div>
      </Card>

      {/* ── Submit ── */}
      <button type="submit" disabled={loading}
        className="w-full rounded-2xl text-white font-bold text-base py-4 transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
        style={{ background: BLUE, boxShadow: '0 4px 20px rgba(74,144,226,0.35)' }}>
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
            Finding activities...
          </span>
        ) : '🔍 Find Activities →'}
      </button>

      <div className="pb-2" />

    </form>
  )
}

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

const defaultForm = {
  location: '',
  numKids: 1,
  ages: [''],
  interests: [],
  schedule: 'Weekend',
  timeAvailable: 'Half day',
  activityType: 'Quick outing',
  budget: 'Free',
  indoorOutdoor: 'No preference',
}

export default function SearchForm({ onSubmit, loading }) {
  const [form, setForm] = useState(defaultForm)
  const [errors, setErrors] = useState({})
  const [locating, setLocating] = useState(false)

  // Update a simple top-level field
  function setField(name, value) {
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }))
  }

  // Update number of kids — resize the ages array accordingly
  function setNumKids(n) {
    const num = Math.max(1, Math.min(10, Number(n)))
    setForm(prev => {
      const ages = [...prev.ages]
      while (ages.length < num) ages.push('')
      return { ...prev, numKids: num, ages: ages.slice(0, num) }
    })
  }

  // Update a specific kid's age
  function setAge(index, value) {
    setForm(prev => {
      const ages = [...prev.ages]
      ages[index] = value
      return { ...prev, ages }
    })
  }

  // Toggle an interest tag on/off
  function toggleInterest(label) {
    setForm(prev => {
      const already = prev.interests.includes(label)
      const interests = already
        ? prev.interests.filter(i => i !== label)
        : [...prev.interests, label]
      return { ...prev, interests }
    })
    if (errors.interests) setErrors(prev => ({ ...prev, interests: null }))
  }

  // Auto-detect location via browser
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

  // Validate before submitting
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
    <form onSubmit={handleSubmit} noValidate className="space-y-0">

      {/* ── Intro line ── */}
      <div className="px-12 sm:px-16 pt-8 pb-2">
        <p className="text-sm font-semibold text-gray-600 leading-relaxed">
          Answer a few quick questions and we'll find 5 great things to do near you.
        </p>
      </div>

      <Divider />

      {/* ── Section 1: Location ── */}
      <Section step="1" title="Where are you?">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={form.location}
            onChange={e => setField('location', e.target.value)}
            placeholder="City, state or ZIP code"
            className={`flex-1 rounded-xl border px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
              errors.location ? 'border-red-300 bg-red-50' : 'border-indigo-100 bg-indigo-50/40'
            }`}
          />
          <button type="button" onClick={useMyLocation} disabled={locating}
            className="sm:w-auto w-full whitespace-nowrap rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-200 px-5 py-3.5 text-sm font-semibold hover:bg-indigo-100 transition disabled:opacity-50">
            {locating ? '⏳ Locating...' : '📍 Use my location'}
          </button>
        </div>
        {errors.location && <p className="text-red-500 text-xs mt-3">{errors.location}</p>}
      </Section>

      <Divider />

      {/* ── Section 2: Kids ── */}
      <Section step="2" title="About your kids">
        <div className="flex items-center gap-5 mb-8">
          <span className="text-sm text-gray-500 font-medium">Number of kids</span>
          <div className="flex items-center gap-4 bg-indigo-50 rounded-2xl px-5 py-3">
            <button type="button" onClick={() => setNumKids(form.numKids - 1)}
              className="w-9 h-9 rounded-full bg-white shadow text-indigo-500 text-xl font-bold hover:bg-indigo-50 transition flex items-center justify-center">−</button>
            <span className="text-2xl font-bold w-6 text-center text-indigo-700">{form.numKids}</span>
            <button type="button" onClick={() => setNumKids(form.numKids + 1)}
              className="w-9 h-9 rounded-full bg-white shadow text-indigo-500 text-xl font-bold hover:bg-indigo-50 transition flex items-center justify-center">+</button>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-4">Ages</p>
          <div className="flex flex-wrap gap-5">
            {form.ages.map((age, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <span className="text-xs text-indigo-400 font-semibold">Kid {i + 1}</span>
                <input type="number" min="0" max="17" value={age}
                  onChange={e => setAge(i, e.target.value)} placeholder="—"
                  className="w-16 h-14 rounded-xl border border-indigo-100 bg-indigo-50/40 text-center text-base font-bold text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"/>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Divider />

      {/* ── Section 3: Interests ── */}
      <Section step="3" title="What do they love?">
        <div className="flex flex-wrap gap-3">
          {INTERESTS.map(({ label, icon }) => {
            const selected = form.interests.includes(label)
            return (
              <button key={label} type="button" onClick={() => toggleInterest(label)}
                className={`rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                  selected
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                    : 'bg-indigo-50/60 text-gray-600 border border-indigo-100 hover:bg-indigo-100'
                }`}>
                <span className="mr-1.5">{icon}</span>{label}
              </button>
            )
          })}
        </div>
        {errors.interests && <p className="text-red-500 text-xs mt-4">{errors.interests}</p>}
      </Section>

      <Divider />

      {/* ── Section 4: Schedule & Time ── */}
      <Section step="4" title="When & how long?">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          <div>
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-4">Schedule</p>
            <div className="flex gap-3 flex-wrap">
              {['Weekdays', 'Weekends', 'Both'].map(opt => (
                <Chip key={opt} selected={form.schedule === opt} onClick={() => setField('schedule', opt)}>{opt}</Chip>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-4">Time available</p>
            <select value={form.timeAvailable} onChange={e => setField('timeAvailable', e.target.value)}
              className="w-full rounded-xl border border-indigo-100 bg-indigo-50/40 px-4 py-3.5 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition cursor-pointer">
              <option>1–2 hours</option>
              <option>Half day</option>
              <option>Full day</option>
              <option>Overnight</option>
              <option>Multi-day</option>
            </select>
          </div>
        </div>
      </Section>

      <Divider />

      {/* ── Section 5: Preferences ── */}
      <Section step="5" title="Your preferences">
        <div className="space-y-8">
          <div>
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-4">Activity type</p>
            <div className="flex flex-wrap gap-3">
              {['Quick outing', 'Overnight', 'Multi-day trip'].map(opt => (
                <Chip key={opt} selected={form.activityType === opt} onClick={() => setField('activityType', opt)}>{opt}</Chip>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div>
              <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-4">Budget</p>
              <div className="flex flex-wrap gap-3">
                {['Free', 'Under $20', 'Moderate', 'Any'].map(opt => (
                  <Chip key={opt} selected={form.budget === opt} onClick={() => setField('budget', opt)}>{opt}</Chip>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-4">Setting</p>
              <div className="flex flex-wrap gap-3">
                {['Indoor', 'Outdoor', 'Either'].map(opt => (
                  <Chip key={opt} selected={form.indoorOutdoor === opt} onClick={() => setField('indoorOutdoor', opt)}>{opt}</Chip>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Submit ── */}
      <div className="px-8 sm:px-12 pt-2 pb-10">
        <button type="submit" disabled={loading}
          className="w-full rounded-2xl text-white font-bold text-base py-5 transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-indigo-200"
          style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              Finding activities...
            </span>
          ) : 'Find Activities →'}
        </button>
      </div>
    </form>
  )
}

/* ── Always-visible section — two column: number | content ── */
function Section({ step, title, children }) {
  return (
    <div className="px-8 sm:px-12 py-10">
      <div className="flex gap-8">
        {/* Left column — large quiet step number */}
        <div className="w-10 flex-shrink-0 pt-0.5">
          <span className="text-4xl font-black text-indigo-100 leading-none select-none">
            {String(step).padStart(2, '0')}
          </span>
        </div>
        {/* Right column — question + inputs */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-bold text-gray-900 mb-6">{title}</h3>
          {children}
        </div>
      </div>
    </div>
  )
}

/* ── Hairline divider between sections ── */
function Divider() {
  return <div className="h-px bg-gray-100" />
}

/* ── Chip toggle button ── */
function Chip({ selected, onClick, children }) {
  return (
    <button type="button" onClick={onClick}
      className={`rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
        selected
          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
          : 'bg-indigo-50/60 text-gray-600 border border-indigo-100 hover:bg-indigo-100'
      }`}>
      {children}
    </button>
  )
}

import { useState, useRef } from 'react'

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
  // Which accordion sections are open. Step 1 open by default, rest closed.
  const [open, setOpen] = useState({ 1: true, 2: false, 3: false, 4: false, 5: false })

  function toggleSection(step) {
    setOpen(prev => ({ ...prev, [step]: !prev[step] }))
  }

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
    <form onSubmit={handleSubmit} noValidate className="space-y-3">

      {/* ── Step 1: Location ── */}
      <Accordion step={1} icon="📍" title="Where are you?" summary={form.location || null}
        open={open[1]} onToggle={() => toggleSection(1)}>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={form.location}
            onChange={e => setField('location', e.target.value)}
            placeholder="City, state or ZIP code"
            className={`flex-1 rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition bg-indigo-50/40 ${
              errors.location ? 'border-red-300 bg-red-50' : 'border-indigo-100'
            }`}
          />
          <button type="button" onClick={useMyLocation} disabled={locating}
            className="sm:w-auto w-full whitespace-nowrap rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-200 px-5 py-3 text-sm font-semibold hover:bg-indigo-100 transition disabled:opacity-50">
            {locating ? '⏳ Locating...' : '📍 Use my location'}
          </button>
        </div>
        {errors.location && <p className="text-red-500 text-xs mt-2">{errors.location}</p>}
      </Accordion>

      {/* ── Step 2: Kids ── */}
      <Accordion step={2} icon="👧" title="About your kids"
        summary={form.numKids ? `${form.numKids} kid${form.numKids > 1 ? 's' : ''}, ages: ${form.ages.filter(Boolean).join(', ') || '—'}` : null}
        open={open[2]} onToggle={() => toggleSection(2)}>
        <div className="flex items-center gap-4 mb-6">
          <span className="text-sm text-gray-500 font-medium">Number of kids</span>
          <div className="flex items-center gap-3 bg-indigo-50 rounded-2xl px-4 py-2">
            <button type="button" onClick={() => setNumKids(form.numKids - 1)}
              className="w-8 h-8 rounded-full bg-white shadow text-indigo-500 text-lg font-bold hover:bg-indigo-50 transition flex items-center justify-center">−</button>
            <span className="text-xl font-bold w-6 text-center text-indigo-700">{form.numKids}</span>
            <button type="button" onClick={() => setNumKids(form.numKids + 1)}
              className="w-8 h-8 rounded-full bg-white shadow text-indigo-500 text-lg font-bold hover:bg-indigo-50 transition flex items-center justify-center">+</button>
          </div>
        </div>
        <div className="flex flex-wrap gap-4">
          {form.ages.map((age, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <span className="text-xs text-indigo-400 font-semibold">Kid {i + 1}</span>
              <input type="number" min="0" max="17" value={age}
                onChange={e => setAge(i, e.target.value)} placeholder="age"
                className="w-16 h-12 rounded-xl border border-indigo-100 bg-indigo-50/40 text-center text-sm font-bold text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"/>
            </div>
          ))}
        </div>
      </Accordion>

      {/* ── Step 3: Interests ── */}
      <Accordion step={3} icon="✨" title="What do they love?"
        summary={form.interests.length ? form.interests.join(' · ') : null}
        open={open[3]} onToggle={() => toggleSection(3)} error={errors.interests}>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map(({ label, icon }) => {
            const selected = form.interests.includes(label)
            return (
              <button key={label} type="button" onClick={() => toggleInterest(label)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                  selected
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-105'
                    : 'bg-indigo-50/60 text-gray-600 border border-indigo-100 hover:bg-indigo-100 hover:border-indigo-300'
                }`}>
                <span className="mr-1">{icon}</span>{label}
              </button>
            )
          })}
        </div>
      </Accordion>

      {/* ── Step 4: Schedule & Time ── */}
      <Accordion step={4} icon="🗓️" title="When & how long?"
        summary={form.schedule && form.timeAvailable ? `${form.schedule} · ${form.timeAvailable}` : null}
        open={open[4]} onToggle={() => toggleSection(4)}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3">Schedule</p>
            <div className="flex gap-2 flex-wrap">
              {['Weekdays', 'Weekends', 'Both'].map(opt => (
                <Chip key={opt} selected={form.schedule === opt} onClick={() => setField('schedule', opt)}>{opt}</Chip>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3">Time available</p>
            <select value={form.timeAvailable} onChange={e => setField('timeAvailable', e.target.value)}
              className="w-full rounded-xl border border-indigo-100 bg-indigo-50/40 px-4 py-3 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition cursor-pointer">
              <option>1–2 hours</option>
              <option>Half day</option>
              <option>Full day</option>
              <option>Overnight</option>
              <option>Multi-day</option>
            </select>
          </div>
        </div>
      </Accordion>

      {/* ── Step 5: Preferences ── */}
      <Accordion step={5} icon="⚙️" title="Your preferences"
        summary={[form.activityType, form.budget, form.indoorOutdoor].filter(Boolean).join(' · ')}
        open={open[5]} onToggle={() => toggleSection(5)}>
        <div className="space-y-6">
          <div>
            <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3">Activity type</p>
            <div className="flex flex-wrap gap-2">
              {['Quick outing', 'Overnight', 'Multi-day trip'].map(opt => (
                <Chip key={opt} selected={form.activityType === opt} onClick={() => setField('activityType', opt)}>{opt}</Chip>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3">Budget</p>
              <div className="flex flex-wrap gap-2">
                {['Free', 'Under $20', 'Moderate', 'Any'].map(opt => (
                  <Chip key={opt} selected={form.budget === opt} onClick={() => setField('budget', opt)}>{opt}</Chip>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3">Setting</p>
              <div className="flex flex-wrap gap-2">
                {['Indoor', 'Outdoor', 'Either'].map(opt => (
                  <Chip key={opt} selected={form.indoorOutdoor === opt} onClick={() => setField('indoorOutdoor', opt)}>{opt}</Chip>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Accordion>

      {/* ── Submit ── */}
      <button type="submit" disabled={loading}
        className="w-full rounded-2xl text-white font-bold text-base py-4 mt-2 transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-indigo-200"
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
    </form>
  )
}

/* ── Accordion section ── */
function Accordion({ step, icon, title, summary, open, onToggle, error, children }) {
  return (
    <div className={`bg-white rounded-2xl shadow-sm overflow-hidden transition-all ${open ? 'shadow-indigo-100' : ''}`}>
      {/* Header — always visible, click to expand/collapse */}
      <button type="button" onClick={onToggle}
        className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-indigo-50/40 transition">
        <span className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 transition-colors ${
          open ? 'bg-indigo-600 text-white' : 'bg-indigo-100 text-indigo-500'
        }`}>{step}</span>
        <span className="flex-1 min-w-0">
          <span className="text-sm font-bold text-gray-800">{icon} {title}</span>
          {!open && summary && (
            <span className="block text-xs text-indigo-400 truncate mt-0.5">{summary}</span>
          )}
          {error && !open && (
            <span className="block text-xs text-red-400 mt-0.5">{error}</span>
          )}
        </span>
        <span className={`text-indigo-300 text-lg transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>⌄</span>
      </button>

      {/* Collapsible body */}
      {open && (
        <div className="px-5 pb-5 pt-1">
          <div className="border-t border-indigo-50 pt-4">
            {children}
            {error && <p className="text-red-500 text-xs mt-3">{error}</p>}
          </div>
        </div>
      )}
    </div>
  )
}

/* ── Chip toggle button ── */
function Chip({ selected, onClick, children }) {
  return (
    <button type="button" onClick={onClick}
      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
        selected
          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
          : 'bg-indigo-50/60 text-gray-600 border border-indigo-100 hover:bg-indigo-100'
      }`}>
      {children}
    </button>
  )
}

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
    <form onSubmit={handleSubmit} noValidate className="space-y-5">

      {/* ── Step 1: Location ── */}
      <Section step="1" icon="📍" title="Where are you?">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={form.location}
            onChange={e => setField('location', e.target.value)}
            placeholder="City, state or ZIP code"
            className={`flex-1 rounded-xl border-2 px-4 py-3 text-sm focus:outline-none focus:border-orange-400 transition ${
              errors.location ? 'border-red-300 bg-red-50' : 'border-gray-100 bg-gray-50 hover:border-gray-200'
            }`}
          />
          <button
            type="button"
            onClick={useMyLocation}
            disabled={locating}
            className="sm:w-auto w-full whitespace-nowrap rounded-xl bg-orange-50 text-orange-600 border-2 border-orange-100 px-5 py-3 text-sm font-semibold hover:bg-orange-100 transition disabled:opacity-50"
          >
            {locating ? '⏳ Locating...' : '📍 Use my location'}
          </button>
        </div>
        {errors.location && <p className="text-red-500 text-xs mt-2">{errors.location}</p>}
      </Section>

      {/* ── Step 2: Kids ── */}
      <Section step="2" icon="👧" title="Tell us about your kids">
        <div className="flex items-center gap-4 mb-5">
          <span className="text-sm text-gray-500 font-medium">Number of kids</span>
          <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2 border-2 border-gray-100">
            <button
              type="button"
              onClick={() => setNumKids(form.numKids - 1)}
              className="w-8 h-8 rounded-full bg-white shadow-sm text-orange-500 text-xl font-bold hover:bg-orange-50 transition flex items-center justify-center"
            >−</button>
            <span className="text-xl font-bold w-6 text-center text-gray-800">{form.numKids}</span>
            <button
              type="button"
              onClick={() => setNumKids(form.numKids + 1)}
              className="w-8 h-8 rounded-full bg-white shadow-sm text-orange-500 text-xl font-bold hover:bg-orange-50 transition flex items-center justify-center"
            >+</button>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          {form.ages.map((age, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <span className="text-xs text-gray-400 font-medium">Kid {i + 1}</span>
              <input
                type="number"
                min="0"
                max="17"
                value={age}
                onChange={e => setAge(i, e.target.value)}
                placeholder="age"
                className="w-16 h-12 rounded-xl border-2 border-gray-100 bg-gray-50 text-center text-sm font-semibold focus:outline-none focus:border-orange-400 transition"
              />
            </div>
          ))}
        </div>
      </Section>

      {/* ── Step 3: Interests ── */}
      <Section step="3" icon="✨" title="What do they love?" required error={errors.interests}>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map(({ label, icon }) => {
            const selected = form.interests.includes(label)
            return (
              <button
                key={label}
                type="button"
                onClick={() => toggleInterest(label)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all border-2 ${
                  selected
                    ? 'bg-orange-500 text-white border-orange-500 shadow-sm scale-105'
                    : 'bg-gray-50 text-gray-600 border-gray-100 hover:border-orange-200 hover:bg-orange-50'
                }`}
              >
                <span className="mr-1">{icon}</span>{label}
              </button>
            )
          })}
        </div>
      </Section>

      {/* ── Step 4: Schedule & Time ── */}
      <Section step="4" icon="🗓️" title="When & for how long?">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Schedule</p>
            <div className="flex gap-2 flex-wrap">
              {['Weekdays', 'Weekends', 'Both'].map(opt => (
                <ToggleButton key={opt} selected={form.schedule === opt} onClick={() => setField('schedule', opt)}>
                  {opt}
                </ToggleButton>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Time available</p>
            <select
              value={form.timeAvailable}
              onChange={e => setField('timeAvailable', e.target.value)}
              className="w-full rounded-xl border-2 border-gray-100 bg-gray-50 px-4 py-3 text-sm font-medium focus:outline-none focus:border-orange-400 transition appearance-none cursor-pointer"
            >
              <option>1–2 hours</option>
              <option>Half day</option>
              <option>Full day</option>
              <option>Overnight</option>
              <option>Multi-day</option>
            </select>
          </div>
        </div>
      </Section>

      {/* ── Step 5: Preferences ── */}
      <Section step="5" icon="⚙️" title="Your preferences">
        <div className="space-y-5">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Activity type</p>
            <div className="flex flex-wrap gap-2">
              {['Quick outing', 'Overnight', 'Multi-day trip'].map(opt => (
                <ToggleButton key={opt} selected={form.activityType === opt} onClick={() => setField('activityType', opt)}>
                  {opt}
                </ToggleButton>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Budget</p>
              <div className="flex flex-wrap gap-2">
                {['Free', 'Under $20', 'Moderate', 'Any'].map(opt => (
                  <ToggleButton key={opt} selected={form.budget === opt} onClick={() => setField('budget', opt)}>
                    {opt}
                  </ToggleButton>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Setting</p>
              <div className="flex flex-wrap gap-2">
                {['Indoor', 'Outdoor', 'Either'].map(opt => (
                  <ToggleButton key={opt} selected={form.indoorOutdoor === opt} onClick={() => setField('indoorOutdoor', opt)}>
                    {opt}
                  </ToggleButton>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Submit ── */}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-2xl bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold text-lg py-5 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-orange-200"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
            Finding activities...
          </span>
        ) : (
          'Find Activities →'
        )}
      </button>
    </form>
  )
}

/* ── Reusable sub-components ── */

function Section({ step, icon, title, required, error, children }) {
  return (
    <div className="bg-white rounded-2xl border-2 border-gray-100 p-6">
      <div className="flex items-center gap-3 mb-5">
        <span className="w-7 h-7 rounded-full bg-orange-100 text-orange-600 text-xs font-bold flex items-center justify-center flex-shrink-0">
          {step}
        </span>
        <span className="text-base font-bold text-gray-800">
          {icon} {title}
          {required && <span className="text-red-400 ml-1 font-normal text-sm">*</span>}
        </span>
      </div>
      {children}
      {error && <p className="text-red-500 text-xs mt-3">{error}</p>}
    </div>
  )
}

function ToggleButton({ selected, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all border-2 ${
        selected
          ? 'bg-orange-500 text-white border-orange-500 shadow-sm'
          : 'bg-gray-50 text-gray-600 border-gray-100 hover:border-orange-200 hover:bg-orange-50'
      }`}
    >
      {children}
    </button>
  )
}

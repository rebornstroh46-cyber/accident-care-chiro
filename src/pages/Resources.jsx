const categories = [
  {
    title: 'Immediate Steps After an Accident',
    color: 'fire',
    icon: '🚨',
    items: [
      { label: 'Call 911 and get a police report number', done: true },
      { label: 'Seek medical/chiropractic evaluation within 72 hours', done: true },
      { label: 'Document the scene: photos, witness info, insurance details', done: true },
      { label: 'Do NOT admit fault at the scene', done: true },
      { label: 'Notify your insurance company', done: true },
    ],
  },
  {
    title: 'Chiropractic Care Resources',
    color: 'ice',
    icon: '🦴',
    items: [
      { label: 'Find a Provider Near You (coming soon)', done: false },
      { label: 'What to Expect at Your First Visit', done: true },
      { label: 'Understanding Your Treatment Plan', done: true },
      { label: 'Spinal Injury Recovery Timeline Guide', done: true },
      { label: 'How to Read Your MRI/X-Ray Report', done: false },
    ],
  },
  {
    title: 'Legal & Insurance Guidance',
    color: 'gold',
    icon: '⚖️',
    items: [
      { label: 'How Personal Injury Claims Work', done: true },
      { label: 'Statute of Limitations by State', done: false },
      { label: 'What a "Lien" Means for Your Care', done: true },
      { label: 'Working with a Personal Injury Attorney', done: true },
      { label: 'Negotiating with Insurance Adjusters', done: false },
    ],
  },
  {
    title: 'Mental Health & Wellness',
    color: 'fire',
    icon: '🧠',
    items: [
      { label: 'PTSD After an Auto Accident: Signs & Support', done: true },
      { label: 'Chronic Pain Management Strategies', done: true },
      { label: 'Returning to Work After Injury', done: false },
      { label: 'Sleep & Recovery Optimization', done: true },
      { label: 'Community Support Forums (coming soon)', done: false },
    ],
  },
]

const colorMap = {
  fire: { border: 'border-fire/30', bg: 'bg-fire/5', text: 'text-fire', dot: 'bg-fire' },
  ice:  { border: 'border-ice/30',  bg: 'bg-ice/5',  text: 'text-ice',  dot: 'bg-ice'  },
  gold: { border: 'border-gold/30', bg: 'bg-gold/5', text: 'text-gold', dot: 'bg-gold' },
}

const downloads = [
  { title: 'Accident Documentation Checklist',   type: 'PDF', color: 'fire' },
  { title: 'Symptom Tracking Journal Template',  type: 'PDF', color: 'ice'  },
  { title: 'Provider Appointment Log',           type: 'PDF', color: 'gold' },
  { title: 'Insurance Communication Script',     type: 'PDF', color: 'fire' },
]

export default function Resources() {
  return (
    <div className="pt-24 pb-20">
      <div className="section">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-3">Tools & Guides</p>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-white mb-4">
            <span className="text-gradient-fire-ice">Resources</span>
          </h1>
          <p className="text-white/50 max-w-xl mx-auto">
            Everything you need to navigate your recovery — checklists, guides, templates, and vetted links.
          </p>
        </div>

        {/* Category cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {categories.map(cat => {
            const c = colorMap[cat.color]
            return (
              <div key={cat.title} className={`card p-7 border ${c.border} ${c.bg}`}>
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl">{cat.icon}</span>
                  <h2 className={`font-display font-bold text-xl ${c.text}`}>{cat.title}</h2>
                </div>
                <ul className="space-y-2.5">
                  {cat.items.map(item => (
                    <li key={item.label} className="flex items-start gap-3 text-sm">
                      <span className={`mt-1 flex-shrink-0 w-4 h-4 rounded-full border flex items-center justify-center
                        ${item.done ? `${c.dot} border-transparent` : 'border-white/20 bg-transparent'}`}>
                        {item.done && (
                          <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 12 12">
                            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </span>
                      <span className={item.done ? 'text-white/80' : 'text-white/35 italic'}>{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* Downloads */}
        <div>
          <h2 className="font-display font-bold text-3xl text-white mb-8 text-center">
            Free <span className="text-gradient-fire-ice">Downloads</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {downloads.map(dl => {
              const c = colorMap[dl.color]
              return (
                <button
                  key={dl.title}
                  className={`card p-5 text-left border ${c.border} hover:${c.bg} group transition-all duration-200`}
                  title="Download coming soon"
                >
                  <div className={`w-10 h-10 rounded-lg ${c.bg} flex items-center justify-center mb-3`}>
                    <span className="text-lg">📄</span>
                  </div>
                  <p className="text-sm font-semibold text-white mb-1 group-hover:text-gold transition-colors">
                    {dl.title}
                  </p>
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${c.text}`}>{dl.type}</span>
                  <p className="text-[10px] text-white/30 mt-2">Coming soon</p>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

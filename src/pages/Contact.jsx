import { useState } from 'react'

const contactReasons = [
  'I was in an accident and need care',
  'I\'m a chiropractor looking to join the network',
  'I\'m an attorney seeking referral partnerships',
  'I want to post a job listing',
  'Media / press inquiry',
  'General question',
]

function SparkIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M13 2L4 14h7l-2 8 9-12h-7l2-8z" />
    </svg>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', reason: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors]       = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Name is required'
    if (!form.email.trim())   e.email   = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.reason)         e.reason  = 'Please select a reason'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setErrors(er => ({ ...er, [e.target.name]: undefined }))
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    // Form submission would POST to a backend or form service in production
    setSubmitted(true)
  }

  const inputClass = (field) =>
    `w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-white text-sm placeholder-white/25
     outline-none transition-all duration-200 focus:bg-white/[0.07]
     ${errors[field]
       ? 'border-fire focus:border-fire'
       : 'border-white/15 focus:border-gold'}`

  if (submitted) {
    return (
      <div className="pt-24 pb-20 min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/40 flex items-center justify-center mx-auto mb-6">
            <SparkIcon className="w-10 h-10 text-gold" />
          </div>
          <h2 className="font-display font-bold text-4xl text-white mb-4">Message Received!</h2>
          <p className="text-white/55 mb-8">
            Thanks, <strong className="text-white">{form.name}</strong>. We'll be in touch at{' '}
            <strong className="text-gold">{form.email}</strong> within 1–2 business days.
          </p>
          <button
            onClick={() => { setSubmitted(false); setForm({ name: '', email: '', reason: '', message: '' }) }}
            className="btn-ghost text-sm"
          >
            Send Another Message
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-20">
      <div className="section">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-3">Reach Out</p>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-white mb-4">
            <span className="text-gradient-fire-ice">Contact Us</span>
          </h1>
          <p className="text-white/50 max-w-xl mx-auto">
            Whether you need care, want to join our network, or have a partnership inquiry — we're here.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Side info */}
          <div className="space-y-8">
            {[
              {
                icon: '🔥',
                color: 'fire',
                title: 'Accident Victims',
                body: "If you were just in an accident, we'll connect you with a qualified chiropractor in your area within 24 hours.",
              },
              {
                icon: '🦴',
                color: 'ice',
                title: 'Providers',
                body: "Chiropractors and clinics — join our provider network and receive qualified accident-care patient referrals.",
              },
              {
                icon: '⚡',
                color: 'gold',
                title: 'Attorneys & Partners',
                body: "Build a reliable referral relationship with our vetted provider network across the country.",
              },
            ].map(item => {
              const cl = {
                fire: 'border-fire/30 bg-fire/5 text-fire',
                ice:  'border-ice/30  bg-ice/5  text-ice',
                gold: 'border-gold/30 bg-gold/5 text-gold',
              }[item.color]
              return (
                <div key={item.title} className={`rounded-2xl border p-5 ${cl}`}>
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <h3 className="font-display font-bold text-base mb-1">{item.title}</h3>
                  <p className="text-sm text-white/55">{item.body}</p>
                </div>
              )
            })}
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="card p-8 space-y-5"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    name="name"
                    type="text"
                    placeholder="Jane Smith"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass('name')}
                  />
                  {errors.name && <p className="text-fire text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    name="email"
                    type="email"
                    placeholder="jane@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass('email')}
                  />
                  {errors.email && <p className="text-fire text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-1.5">
                  Reason for Contact *
                </label>
                <select
                  name="reason"
                  value={form.reason}
                  onChange={handleChange}
                  className={`${inputClass('reason')} cursor-pointer`}
                >
                  <option value="" disabled>Select a reason…</option>
                  {contactReasons.map(r => (
                    <option key={r} value={r} className="bg-black">{r}</option>
                  ))}
                </select>
                {errors.reason && <p className="text-fire text-xs mt-1">{errors.reason}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-1.5">
                  Message *
                </label>
                <textarea
                  name="message"
                  rows={6}
                  placeholder="Tell us more about how we can help…"
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass('message')} resize-none`}
                />
                {errors.message && <p className="text-fire text-xs mt-1">{errors.message}</p>}
              </div>

              <button type="submit" className="btn-cta w-full justify-center text-base py-3.5">
                <SparkIcon className="w-4 h-4" /> Send Message
              </button>

              <p className="text-center text-xs text-white/25">
                We typically respond within 1–2 business days. Your information is never sold or shared.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

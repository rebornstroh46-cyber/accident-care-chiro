import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'

/* ─── Page-level SEO title update ───────────────────────────────────── */
function usePageTitle(title) {
  useEffect(() => { document.title = title }, [title])
}

/* ─── Small reusable bits ───────────────────────────────────────────── */
function SectionLabel({ children }) {
  return (
    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold mb-2">
      {children}
    </p>
  )
}

function H2({ id, children, accent = 'ice' }) {
  const grad = accent === 'fire'
    ? 'from-fire to-gold'
    : accent === 'gold'
    ? 'from-gold to-ice'
    : 'from-ice to-ice/60'
  return (
    <h2
      id={id}
      className="font-display font-bold text-3xl md:text-4xl text-white mb-5 scroll-mt-28 flex items-center gap-3"
    >
      {children}
      <span className={`flex-1 h-px bg-gradient-to-r ${grad} opacity-40`} aria-hidden />
    </h2>
  )
}

function Para({ children, className = '' }) {
  return (
    <p className={`text-white/70 text-base leading-[1.85] my-4 ${className}`}>
      {children}
    </p>
  )
}

/* ─── Serve / Do card ───────────────────────────────────────────────── */
function FeatureCard({ icon, title, body, accent = 'ice' }) {
  const border = { ice: 'border-ice/25',  fire: 'border-fire/25', gold: 'border-gold/25' }[accent]
  const bg     = { ice: 'bg-ice/5',       fire: 'bg-fire/5',      gold: 'bg-gold/5'      }[accent]
  const text   = { ice: 'text-ice',       fire: 'text-fire',      gold: 'text-gold'      }[accent]
  const bar    = { ice: 'from-ice',       fire: 'from-fire',      gold: 'from-gold'      }[accent]
  return (
    <div className={`relative rounded-2xl border ${border} ${bg} p-6 overflow-hidden`}>
      <div
        aria-hidden
        className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${bar} to-transparent`}
      />
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className={`font-display font-bold text-lg mb-2 ${text}`}>{title}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{body}</p>
    </div>
  )
}

/* ─── Accordion item ─────────────────────────────────────────────────── */
function AccordionItem({ question, answer, index, isOpen, onToggle }) {
  const bodyRef = useRef(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    if (bodyRef.current) {
      setHeight(isOpen ? bodyRef.current.scrollHeight : 0)
    }
  }, [isOpen])

  const accent = [
    { q: 'text-ice',  border: 'border-ice/40',  glow: 'rgba(96,165,250,0.08)'  },
    { q: 'text-gold', border: 'border-gold/40', glow: 'rgba(245,158,11,0.08)'  },
    { q: 'text-fire', border: 'border-fire/40', glow: 'rgba(220,38,38,0.08)'   },
  ][index % 3]

  return (
    <div
      className={`rounded-2xl border transition-all duration-300 overflow-hidden
                  ${isOpen ? accent.border : 'border-white/10 hover:border-white/20'}`}
      style={{ background: isOpen ? accent.glow : 'rgba(255,255,255,0.02)' }}
    >
      <button
        className="w-full flex items-start justify-between gap-4 p-6 text-left group"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <span
            className={`shrink-0 font-display font-bold text-sm mt-0.5
                        ${isOpen ? accent.q : 'text-white/30'}`}
          >
            Q{index + 1}
          </span>
          <span className={`font-display font-bold text-lg leading-snug transition-colors duration-200
                            ${isOpen ? 'text-white' : 'text-white/75 group-hover:text-white'}`}>
            {question}
          </span>
        </div>
        <span
          className={`shrink-0 w-7 h-7 rounded-full border flex items-center justify-center
                      text-xs font-bold transition-all duration-300 mt-0.5
                      ${isOpen
                        ? `${accent.border} ${accent.q} rotate-45`
                        : 'border-white/20 text-white/40 group-hover:border-white/40 group-hover:text-white/70'
                      }`}
          aria-hidden
        >
          +
        </span>
      </button>

      <div
        style={{ height, transition: 'height 0.3s cubic-bezier(0.4,0,0.2,1)', overflow: 'hidden' }}
      >
        <div ref={bodyRef} className="px-6 pb-6 pl-[3.25rem]">
          <div className={`border-l-2 ${accent.border} pl-4`}>
            <p className="text-white/65 text-sm leading-[1.8]">{answer}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Email CTA form (mailto static-site approach) ───────────────────── */
function JoinForm() {
  const [email, setEmail]       = useState('')
  const [error, setError]       = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    // Open mailto — static site has no backend; user's email client handles delivery
    const subject = encodeURIComponent('Co-op Join Request')
    const body    = encodeURIComponent(
      `New co-op signup request\n\nEmail: ${email}\n\nPlease add me to job alerts, resource updates, and community news.`
    )
    window.open(
      `mailto:misterscotttaylor@gmail.com?subject=${subject}&body=${body}`,
      '_blank'
    )
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-6">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl
                     border-2 border-gold/50 bg-gold/10"
        >
          ⚡
        </div>
        <p className="font-display font-bold text-2xl text-gold mb-2">Your email client just opened!</p>
        <p className="text-white/50 text-sm max-w-sm mx-auto">
          Send the pre-filled message to complete your signup. Check your drafts if it
          didn't open automatically — or email{' '}
          <a
            href="mailto:misterscotttaylor@gmail.com"
            className="text-gold hover:underline"
          >
            misterscotttaylor@gmail.com
          </a>{' '}
          directly.
        </p>
        <button
          onClick={() => { setSubmitted(false); setEmail('') }}
          className="mt-5 text-xs text-white/30 hover:text-white/50 transition-colors underline"
        >
          Use a different email
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/35 text-center mb-4">
        Get job alerts, resource updates, and community news
      </p>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={e => { setEmail(e.target.value); setError('') }}
          className="flex-1 bg-white/[0.04] border border-white/15 rounded-xl px-4 py-3
                     text-white text-sm placeholder-white/25 outline-none transition-all duration-200
                     focus:border-gold/60 focus:bg-gold/5"
          style={{ boxShadow: 'none' }}
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl
                     font-display font-bold text-sm uppercase tracking-wider text-black bg-gold
                     transition-all duration-150 hover:brightness-110 hover:scale-[1.02]
                     active:scale-[0.98] shrink-0"
          style={{ letterSpacing: '0.1em' }}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
            <path d="M13 2L4 14h7l-2 8 9-12h-7l2-8z" />
          </svg>
          Join the Co-op
        </button>
      </div>
      {error && <p className="text-red-400 text-xs text-center">{error}</p>}
      <p className="text-center text-[10px] text-white/20">
        No spam. Workers always free. Unsubscribe anytime.
      </p>
    </form>
  )
}

/* ─── Page ───────────────────────────────────────────────────────────── */
const FAQ_ITEMS = [
  {
    question: 'Is this a chiropractic clinic?',
    answer:
      'No. We are a worker cooperative platform connecting massage therapists and chiropractors with aligned, ethical employment resources and peer support — not a patient-facing clinical service. We exist to serve the practitioners who work in accident care, not to deliver care directly.',
  },
  {
    question: 'Will I have to pay to access job postings?',
    answer:
      'Never for workers. Employers pay modest listing fees that fund community resources like our Legal Support section, resource library, and platform tools. Workers browse, connect, and access all tools at no cost — always.',
  },
  {
    question: 'How is this different from general job sites?',
    answer:
      'This community specializes exclusively in post-MVA care. The job board is not the point — it is a byproduct of a working community. Every future employer listed here understands the unique demands of accident rehabilitation: med-legal documentation, lien-based billing, and patient advocacy in high-stress recovery contexts. You will not find that understanding on Indeed.',
  },
]

export default function AboutCoop() {
  usePageTitle('About the Co-op | Accident Care Chiropractic Network')

  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (i) => setOpenIndex(prev => (prev === i ? null : i))

  return (
    <div className="overflow-x-hidden">

      {/* ══ HERO ══════════════════════════════════════════════════════ */}
      <section className="relative pt-20 pb-14 flex flex-col items-center text-center">
        {/* Edge bleed */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 80% at 0% 60%, rgba(153,27,27,0.2) 0%, transparent 60%),' +
              'radial-gradient(ellipse 60% 80% at 100% 60%, rgba(30,64,175,0.2) 0%, transparent 60%),' +
              'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(245,158,11,0.04) 0%, transparent 60%)',
          }}
        />
        {/* Grid */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),' +
              'linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)',
            backgroundSize: '52px 52px',
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest
                       text-white/30 hover:text-white/60 transition-colors duration-150 mb-10"
          >
            ← Accident Care Co-op
          </Link>

          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-0 rounded-full blur-xl opacity-45"
                style={{
                  background: 'conic-gradient(from 180deg, #60A5FA, #F59E0B, #DC2626, #60A5FA)',
                  transform: 'scale(1.25)',
                }}
              />
              <img
                src="/logo.jpg"
                alt="Accident Care Co-op — spine collision logo"
                className="relative w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-4 border-black"
                style={{ boxShadow: '0 0 40px rgba(96,165,250,0.35), 0 0 40px rgba(220,38,38,0.25)' }}
              />
            </div>
          </div>

          {/* Eye-rule */}
          <div className="flex items-center gap-4 justify-center mb-5">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-ice/60" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">
              Worker Cooperative
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-fire/60" />
          </div>

          {/* Title */}
          <h1 className="font-display font-bold leading-none mb-5">
            <span
              className="block text-5xl sm:text-6xl md:text-7xl"
              style={{
                background: 'linear-gradient(90deg, #60A5FA 0%, #F59E0B 50%, #DC2626 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              ABOUT THE
            </span>
            <span className="block text-4xl sm:text-5xl md:text-6xl text-white mt-1">
              CO-OP
            </span>
          </h1>

          {/* Hero intro — keywords 1, 5, 7 woven naturally */}
          <p className="text-white/60 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Accident Care Co-op is an{' '}
            <span className="text-white font-semibold">accident care chiropractic clinic–focused cooperative</span>{' '}
            built as a{' '}
            <span className="text-white font-semibold">worker cooperative healthcare</span>{' '}
            model — where the practitioners come first. We exist as a{' '}
            <span className="text-white font-semibold">clinical massage therapy community</span>{' '}
            for the people who do this work every day.
          </p>
        </div>
      </section>

      {/* ══ CONTENT ═══════════════════════════════════════════════════ */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-20">

        {/* ── WHO WE SERVE ─────────────────────────────────────────── */}
        <section>
          <SectionLabel>Community</SectionLabel>
          {/* H2 with keyword 2, 4, 6 distributed */}
          <H2 id="who-we-serve" accent="ice">
            Who We Serve
          </H2>

          <Para>
            This platform is built for the{' '}
            <strong className="text-white">massage therapist employment community</strong> — the
            licensed massage therapists, chiropractors, chiropractic assistants, medical billers,
            and support staff who make accident rehabilitation clinics run. Not administrators.
            Not investors. The workers.
          </Para>

          <Para>
            We are building a specialized{' '}
            <strong className="text-white">chiropractic job board</strong> where every listing is
            vetted for relevance to accident care — none of the noise, all of the signal. Alongside
            that, we are growing an{' '}
            <strong className="text-white">auto injury specialist network</strong> where practitioners
            can find peers who speak the same language: med-legal, PIP, lien-based billing, and the
            particular patience that post-MVA patient care demands.
          </Para>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <FeatureCard
              icon="🤲"
              accent="fire"
              title="Massage Therapists"
              body="LMTs specializing in accident care, soft-tissue rehab, and clinical settings. You built this field. This is your community."
            />
            <FeatureCard
              icon="🦴"
              accent="ice"
              title="Chiropractors & Staff"
              body="DCs, chiropractic assistants, and front-office teams in PI-focused practices who want fair employment and peer connection."
            />
            <FeatureCard
              icon="📋"
              accent="gold"
              title="Billers & Case Managers"
              body="The behind-the-scenes professionals who keep accident care practices financially viable and legally compliant."
            />
          </div>
        </section>

        {/* ── WHAT WE DO ───────────────────────────────────────────── */}
        <section>
          <SectionLabel>Mission</SectionLabel>
          {/* H2 with keywords 3, 5, 7 */}
          <H2 id="what-we-do" accent="gold">
            What We Do
          </H2>

          <Para>
            Our core work is{' '}
            <strong className="text-white">post-MVA rehabilitation</strong> workforce support. That
            means building the infrastructure that practitioners need to find good work, stay
            informed, and advocate for themselves — inside a{' '}
            <strong className="text-white">worker cooperative healthcare</strong> model where the
            people using the platform have a voice in how it grows.
          </Para>

          <Para>
            We publish resources for the{' '}
            <strong className="text-white">clinical massage therapy community</strong> — from
            understanding lien agreements to navigating workplace rights at PI clinics — and we
            are building an employer-facing job board where clinics post openly and workers apply
            with full context about pay, culture, and caseload.
          </Para>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            <FeatureCard
              icon="📚"
              accent="ice"
              title="Resources & Education"
              body="Guides on med-legal documentation, billing concepts, workplace rights, and recovery science — written for practitioners, not administrators."
            />
            <FeatureCard
              icon="💼"
              accent="fire"
              title="Specialty Job Board"
              body="Listings exclusively from accident care employers who understand the work. No general massage or generic PT postings — this is PI-care-only territory."
            />
            <FeatureCard
              icon="⚖️"
              accent="gold"
              title="Legal Support Access"
              body="Connecting workers with employment law resources specific to healthcare and accident care settings — funded by employer listing fees, free for workers."
            />
            <FeatureCard
              icon="🤝"
              accent="ice"
              title="Peer Community"
              body="A network of practitioners who share your background and your frustrations. Forums, Q&A, and direct connections coming as the co-op grows."
            />
          </div>
        </section>

        {/* Divider */}
        <div
          aria-hidden
          className="h-px"
          style={{ background: 'linear-gradient(to right, transparent, #DC2626, #F59E0B, #60A5FA, transparent)' }}
        />

        {/* ── FAQ ACCORDION ─────────────────────────────────────────── */}
        <section>
          <SectionLabel>Common Questions</SectionLabel>
          <H2 id="faq" accent="fire">
            You Asked
          </H2>

          <div className="space-y-3 mt-6">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem
                key={i}
                index={i}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
              />
            ))}
          </div>
        </section>

        {/* ── LEGAL CLARIFICATION ───────────────────────────────────── */}
        <section>
          <SectionLabel>Structure & Intent</SectionLabel>
          <H2 id="legal-structure" accent="ice">
            What This Is — and Isn't
          </H2>

          <div
            className="rounded-2xl border border-gold/25 overflow-hidden"
            style={{
              background:
                'linear-gradient(135deg, rgba(245,158,11,0.06) 0%, rgba(0,0,0,0.4) 50%, rgba(96,165,250,0.06) 100%)',
            }}
          >
            {/* Top accent */}
            <div className="h-[3px] bg-gradient-to-r from-fire via-gold to-ice" />

            <div className="p-8 md:p-10">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30
                                flex items-center justify-center text-xl shrink-0">
                  📜
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-gold mb-1">
                    Legal Clarification
                  </h3>
                  <p className="text-xs text-white/35 uppercase tracking-widest">
                    Worker cooperative · not a corporation
                  </p>
                </div>
              </div>

              <blockquote className="border-l-4 border-gold/50 pl-5 mb-6">
                <p className="text-white/80 text-base leading-relaxed italic">
                  "This is not a company. Merchandise sales support community growth and resource
                  availability. No shareholders. No profit distribution to individuals outside the
                  maintenance of said community."
                </p>
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                {[
                  { icon: '🚫', label: 'No shareholders',    color: 'fire' },
                  { icon: '🚫', label: 'No profit distribution', color: 'fire' },
                  { icon: '✅', label: 'Community-sustained', color: 'ice'  },
                ].map(({ icon, label, color }) => {
                  const styles = {
                    fire: 'border-fire/20 bg-fire/5 text-fire',
                    ice:  'border-ice/20  bg-ice/5  text-ice',
                  }
                  return (
                    <div key={label} className={`rounded-xl border ${styles[color]} px-4 py-3 flex items-center gap-3`}>
                      <span className="text-xl">{icon}</span>
                      <span className="text-sm font-semibold">{label}</span>
                    </div>
                  )
                })}
              </div>

              <p className="text-white/45 text-sm leading-relaxed mt-6">
                Revenue from employer listing fees and merchandise sales is reinvested
                entirely into platform development, legal resource access for workers, and
                community operations. For the full picture, see our{' '}
                <Link to="/legal" className="text-ice hover:underline">
                  Legal &amp; Privacy page
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ── JOIN CTA ─────────────────────────────────────────────── */}
        <section>
          <div
            className="rounded-2xl relative overflow-hidden p-8 md:p-12"
            style={{
              background:
                'linear-gradient(135deg, rgba(153,27,27,0.3) 0%, rgba(0,0,0,0.65) 50%, rgba(30,64,175,0.3) 100%)',
              border: '1px solid rgba(245,158,11,0.25)',
            }}
          >
            {/* Spark corners */}
            {[
              'top-4 left-4 text-fire',
              'top-4 right-4 text-ice',
              'bottom-4 left-4 text-ice',
              'bottom-4 right-4 text-fire',
            ].map((pos, i) => (
              <svg
                key={i}
                viewBox="0 0 24 24"
                aria-hidden
                className={`absolute ${pos} w-5 h-5 opacity-40`}
                fill="currentColor"
              >
                <path d="M13 2L4 14h7l-2 8 9-12h-7l2-8z" />
              </svg>
            ))}

            <div className="text-center mb-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold mb-3">
                Free for workers · always
              </p>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-3">
                Join the Co-op
              </h2>
              <p className="text-white/50 text-sm max-w-md mx-auto leading-relaxed">
                Get job alerts for accident care positions, resource drops, and community
                news — before we open to the general public.
              </p>
            </div>

            <div className="max-w-lg mx-auto">
              <JoinForm />
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row
                            items-center justify-center gap-4 text-xs text-white/25">
              <Link to="/founder"   className="hover:text-white/50 transition-colors">About the Founder</Link>
              <span aria-hidden>·</span>
              <Link to="/resources" className="hover:text-white/50 transition-colors">Browse Resources</Link>
              <span aria-hidden>·</span>
              <Link to="/legal"     className="hover:text-white/50 transition-colors">Legal &amp; Privacy</Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}

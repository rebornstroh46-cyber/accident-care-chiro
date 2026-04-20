import { Link } from 'react-router-dom'

/* ─── Pull Quote ────────────────────────────────────────────────────── */
function PullQuote({ children, accent = 'ice' }) {
  const border = accent === 'fire' ? 'border-fire' : 'border-ice'
  const text   = accent === 'fire' ? 'text-fire'   : 'text-ice'

  return (
    <blockquote
      className={`relative my-10 pl-6 border-l-4 ${border}`}
    >
      {/* Faint background tint */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-r-xl pointer-events-none"
        style={{
          background: accent === 'fire'
            ? 'linear-gradient(90deg, rgba(220,38,38,0.06) 0%, transparent 80%)'
            : 'linear-gradient(90deg, rgba(96,165,250,0.06) 0%, transparent 80%)',
        }}
      />
      <p className={`relative font-display font-bold italic text-xl md:text-2xl leading-snug ${text}`}>
        {children}
      </p>
    </blockquote>
  )
}

/* ─── Prose paragraph ───────────────────────────────────────────────── */
function Para({ children, className = '' }) {
  return (
    <p className={`text-white/75 text-base md:text-lg leading-[1.85] my-5 ${className}`}>
      {children}
    </p>
  )
}

/* ─── Career stat chip ──────────────────────────────────────────────── */
function StatChip({ value, label, color }) {
  const styles = {
    fire: 'border-fire/30 bg-fire/5 text-fire',
    ice:  'border-ice/30  bg-ice/5  text-ice',
    gold: 'border-gold/30 bg-gold/5 text-gold',
  }
  return (
    <div className={`rounded-2xl border px-5 py-4 text-center ${styles[color]}`}>
      <p className="font-display font-bold text-3xl md:text-4xl leading-none mb-1">{value}</p>
      <p className="text-xs uppercase tracking-widest text-white/45">{label}</p>
    </div>
  )
}

/* ─── Section divider ───────────────────────────────────────────────── */
function Divider({ left = 'fire', right = 'ice' }) {
  const l = left  === 'fire' ? '#DC2626' : left  === 'ice' ? '#60A5FA' : '#F59E0B'
  const r = right === 'ice'  ? '#60A5FA' : right === 'fire' ? '#DC2626' : '#F59E0B'
  return (
    <div
      aria-hidden
      className="h-px my-12"
      style={{ background: `linear-gradient(to right, transparent, ${l}, #F59E0B, ${r}, transparent)` }}
    />
  )
}

/* ─── Main page ─────────────────────────────────────────────────────── */
export default function Founder() {
  return (
    <div className="overflow-x-hidden">

      {/* ══ HERO ══════════════════════════════════════════════════════ */}
      <section className="relative pt-20 pb-16 flex flex-col items-center text-center">

        {/* Edge bleed gradients */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 55% 70% at 0% 50%, rgba(153,27,27,0.22) 0%, transparent 65%),' +
              'radial-gradient(ellipse 55% 70% at 100% 50%, rgba(30,64,175,0.22) 0%, transparent 65%),' +
              'radial-gradient(ellipse 40% 50% at 50% 0%, rgba(0,0,0,0) 0%, #000 80%)',
          }}
        />

        {/* Subtle grid */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),' +
              'linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)',
            backgroundSize: '52px 52px',
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">

          {/* Back nav */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest
                       text-white/30 hover:text-white/60 transition-colors duration-150 mb-10"
          >
            <span>←</span> Accident Care Co-op
          </Link>

          {/* Logo — medium, centered */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-0 rounded-full blur-xl opacity-50"
                style={{
                  background: 'conic-gradient(from 0deg, #DC2626, #F59E0B, #60A5FA, #DC2626)',
                  transform: 'scale(1.2)',
                }}
              />
              <img
                src="/logo.jpg"
                alt="Accident Care Co-op — spine collision graphic"
                className="relative w-24 h-24 md:w-28 md:h-28 rounded-full object-cover
                           border-4 border-black"
                style={{
                  boxShadow: '0 0 40px rgba(220,38,38,0.4), 0 0 40px rgba(96,165,250,0.25)',
                }}
              />
            </div>
          </div>

          {/* Eye-rule above title */}
          <div className="flex items-center gap-4 justify-center mb-5">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-fire/60" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">
              Origin Story
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-ice/60" />
          </div>

          {/* Page title */}
          <h1 className="font-display font-bold leading-none mb-6">
            <span
              className="block text-6xl sm:text-7xl md:text-8xl"
              style={{
                background: 'linear-gradient(90deg, #DC2626 0%, #F59E0B 40%, #60A5FA 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              THE
            </span>
            <span className="block text-5xl sm:text-6xl md:text-7xl text-white mt-1">
              FOUNDER
            </span>
          </h1>

          <p className="text-white/40 text-sm tracking-wide">
            12+ years in accident care · massage therapist turned co-op builder
          </p>
        </div>
      </section>

      {/* ══ STATS ROW ═════════════════════════════════════════════════ */}
      <section className="pb-4">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-3 gap-4">
            <StatChip value="12+"  label="Years in care"    color="fire" />
            <StatChip value="MVA"  label="Specialty"        color="gold" />
            <StatChip value="1"    label="Co-op built"      color="ice"  />
          </div>
        </div>
      </section>

      {/* ══ MAIN CONTENT ══════════════════════════════════════════════ */}
      <article className="max-w-2xl mx-auto px-4 sm:px-6 pt-14 pb-20">

        {/* ── Opening ── */}
        <PullQuote accent="fire">
          "I started in the accident care field as a massage therapist 12+ years ago."
        </PullQuote>

        <Para>
          A workplace injury put me on the other side of the table — suddenly I was the one
          needing chiropractic and massage care to recover. That shift in perspective wasn't
          just personal. It was clarifying.
        </Para>

        <Divider left="fire" right="gold" />

        {/* ── Body ── */}
        <Para>
          That experience changed everything. Since that day, I've dedicated my career to
          taking care of people in the same situation: those recovering from motor vehicle
          accidents, navigating pain, and trying to get their lives back.
        </Para>

        <Para>
          Working in this space means straddling two worlds — the clinical and the clerical,
          the patient-facing and the paperwork. You learn quickly that great care doesn't
          happen in isolation. It happens when providers communicate, when systems support
          the practitioner, and when workers feel valued enough to stay in the field.
        </Para>

        <Divider left="gold" right="ice" />

        {/* ── Transition ── */}
        <Para>
          Now, with the tools we have for sharing information and connecting professionals,
          it was time to build something bigger.
        </Para>

        <PullQuote accent="ice">
          "This co-op is for the massage therapists, chiropractors, and support staff who
          share that same passion for patient care — and who deserve a community that has
          their backs, too."
        </PullQuote>

        <Para>
          The accident care space is one of the most underserved communities in healthcare
          when it comes to worker resources. Job boards that don't understand our niche.
          Platforms that treat clinical work like any other gig. We deserve better — and this
          is the start of building it.
        </Para>

        <Divider left="ice" right="fire" />

        {/* ── Closing ── */}
        <PullQuote accent="fire">
          "Whether you're looking for resources, fair employment, or just people who
          understand this work — you're in the right place."
        </PullQuote>

        <Para>
          This platform is early. It's growing. And it's built by someone who has lived
          this work — not just studied it. Every feature, every resource, every job listing
          is added with real practitioners in mind.
        </Para>

        {/* ── Signature ── */}
        <div className="mt-12 mb-14 flex items-start gap-4">
          <div
            aria-hidden
            className="mt-1 w-8 h-8 rounded-full shrink-0 border-2 border-white/20
                       flex items-center justify-center text-sm"
          >
            S
          </div>
          <div>
            <p
              className="font-display font-bold text-2xl md:text-3xl text-white"
              style={{ letterSpacing: '-0.01em' }}
            >
              — Scott, Founder
            </p>
            <p className="text-xs text-white/30 mt-1 uppercase tracking-widest">
              Accident Care Co-op · accidentcarechiropractic.net
            </p>
          </div>
        </div>

        {/* ── CTA ── */}
        <div
          className="rounded-2xl p-8 md:p-10 text-center relative overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, rgba(153,27,27,0.25) 0%, rgba(0,0,0,0.5) 50%, rgba(30,64,175,0.25) 100%)',
            border: '1px solid rgba(245,158,11,0.2)',
          }}
        >
          {/* Corner sparks */}
          {['top-3 left-3 text-fire', 'top-3 right-3 text-ice',
            'bottom-3 left-3 text-ice', 'bottom-3 right-3 text-fire'].map((pos, i) => (
            <svg
              key={i}
              viewBox="0 0 24 24"
              aria-hidden
              className={`absolute ${pos} w-4 h-4 opacity-50`}
              fill="currentColor"
            >
              <path d="M13 2L4 14h7l-2 8 9-12h-7l2-8z" />
            </svg>
          ))}

          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold mb-3">
            Ready to connect?
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-3">
            Join the Community
          </h2>
          <p className="text-white/50 text-sm leading-relaxed max-w-sm mx-auto mb-7">
            Whether you're a patient, a practitioner, or somewhere in between —
            there's a place for you here.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full
                         font-semibold text-black bg-gold transition-all duration-200
                         hover:brightness-110 hover:scale-105 hover:shadow-[0_0_20px_rgba(245,158,11,0.5)]
                         active:scale-95"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                <path d="M13 2L4 14h7l-2 8 9-12h-7l2-8z" />
              </svg>
              Join the Community
            </Link>
            <Link
              to="/resources"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full
                         font-semibold text-white border border-white/30 bg-white/5 backdrop-blur-sm
                         transition-all duration-200 hover:border-white/60 hover:bg-white/10
                         hover:scale-105 active:scale-95"
            >
              Browse Resources
            </Link>
          </div>
        </div>

        {/* ── Bottom back-link ── */}
        <div className="mt-10 text-center">
          <Link
            to="/"
            className="text-xs text-white/25 hover:text-white/50 transition-colors duration-150
                       uppercase tracking-widest"
          >
            ← Back to main site
          </Link>
        </div>

      </article>
    </div>
  )
}

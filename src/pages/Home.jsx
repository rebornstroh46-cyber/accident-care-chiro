import { Link } from 'react-router-dom'

/* ── Spark / impact particle SVG ── */
function SparkIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M13 2L4 14h7l-2 8 9-12h-7l2-8z" />
    </svg>
  )
}

/* ── Animated "Launching Soon" badge ── */
function LaunchBadge() {
  return (
    <div className="flex items-center justify-center mb-6">
      <span className="badge border border-gold/60 bg-gold/10 text-gold animate-pulse-slow">
        <SparkIcon className="w-3 h-3" />
        Launching Soon
        <SparkIcon className="w-3 h-3" />
      </span>
    </div>
  )
}

/* ── Stat card ── */
function StatCard({ value, label, color }) {
  const colorMap = {
    fire: 'text-fire border-fire/30 bg-fire/5',
    ice:  'text-ice  border-ice/30  bg-ice/5',
    gold: 'text-gold border-gold/30 bg-gold/5',
  }
  return (
    <div className={`card p-6 text-center border ${colorMap[color]}`}>
      <p className="text-3xl font-display font-bold mb-1">{value}</p>
      <p className="text-xs uppercase tracking-widest text-white/50">{label}</p>
    </div>
  )
}

/* ── Feature card ── */
function FeatureCard({ icon, title, description, accent }) {
  const accentLine = accent === 'fire'
    ? 'from-fire to-transparent'
    : accent === 'ice'
    ? 'from-ice to-transparent'
    : 'from-gold to-transparent'

  return (
    <div className="card p-7 group">
      {/* top accent line */}
      <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${accentLine}`} />
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-display font-bold text-xl mb-2 text-white">{title}</h3>
      <p className="text-sm text-white/60 leading-relaxed">{description}</p>
    </div>
  )
}

/* ── Main Home component ── */
export default function Home() {
  return (
    <div className="overflow-x-hidden">

      {/* ═══ HERO ═══════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-16">
        {/* Radial ambient glows */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 40% at 20% 50%, rgba(153,27,27,0.25) 0%, transparent 70%),' +
              'radial-gradient(ellipse 60% 40% at 80% 50%, rgba(30,64,175,0.25) 0%, transparent 70%),' +
              'radial-gradient(ellipse 40% 60% at 50% 50%, rgba(245,158,11,0.05) 0%, transparent 70%)',
          }}
        />

        {/* Subtle grid overlay */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),' +
              'linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
          <LaunchBadge />

          {/* Logo — animated float */}
          <div className="animate-float mb-8">
            <div className="relative">
              {/* Outer glow rings */}
              <div
                aria-hidden
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    'conic-gradient(from 0deg, #DC2626, #F59E0B, #60A5FA, #DC2626)',
                  filter: 'blur(16px)',
                  opacity: 0.5,
                  transform: 'scale(1.15)',
                }}
              />
              <img
                src="/logo.jpg"
                alt="Accident Care Co-op — spine with colliding cars"
                className="relative w-52 h-52 md:w-64 md:h-64 rounded-full object-cover
                           border-4 border-black shadow-[0_0_60px_rgba(220,38,38,0.5),0_0_60px_rgba(96,165,250,0.3)]"
              />
            </div>
          </div>

          {/* Headline */}
          <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-none mb-4">
            <span className="text-gradient-fire-ice">Accident Care</span>
            <br />
            <span className="text-white/90">Co-op</span>
          </h1>

          {/* Tagline */}
          <p className="text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed mb-3">
            Where <span className="text-fire font-semibold">fire</span> meets{' '}
            <span className="text-ice font-semibold">ice</span> — connecting accident victims
            with trusted chiropractic care, legal resources, and community support.
          </p>

          {/* Fire | Ice visual divider */}
          <div className="flex items-center gap-3 my-6">
            <SparkIcon className="w-5 h-5 text-fire" />
            <div className="divider-fire-ice w-32 rounded-full" />
            <SparkIcon className="w-5 h-5 text-gold" />
            <div className="divider-fire-ice w-32 rounded-full" />
            <SparkIcon className="w-5 h-5 text-ice" />
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Link to="/contact" className="btn-cta text-base px-8 py-3.5">
              <SparkIcon className="w-4 h-4" /> Get Help Now
            </Link>
            <Link to="/resources" className="btn-ghost text-base px-8 py-3.5">
              Explore Resources
            </Link>
          </div>

          {/* Domain badges */}
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            <a
              href="https://accidentcarechiropractic.shop"
              className="flex items-center gap-2 rounded-full border border-fire/40 bg-fire/5
                         px-4 py-1.5 text-xs font-semibold text-fire hover:border-fire hover:bg-fire/10
                         transition-all duration-200"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-fire" />
              .shop — Merch
            </a>
            <a
              href="https://accidentcarechiropractic.store"
              className="flex items-center gap-2 rounded-full border border-ice/40 bg-ice/5
                         px-4 py-1.5 text-xs font-semibold text-ice hover:border-ice hover:bg-ice/10
                         transition-all duration-200"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-ice" />
              .store — Apps
            </a>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* ═══ STATS ═══════════════════════════════════════════════════════ */}
      <section className="py-16 bg-gradient-to-b from-black via-[#0a0000] to-black">
        <div className="section pt-0 pb-0">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <StatCard value="10,000+" label="Accident Victims Helped" color="fire" />
            <StatCard value="500+"    label="Verified Providers"       color="gold" />
            <StatCard value="50+"     label="States Covered"           color="ice"  />
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ════════════════════════════════════════════════════ */}
      <section className="py-20">
        <div className="section">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-3">Why Accident Care Co-op?</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
              Your Recovery,{' '}
              <span className="text-gradient-fire-ice">Our Mission</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto leading-relaxed">
              We bridge the gap between accident victims and the care they deserve — fast, transparent, and community-driven.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              icon="🔥"
              accent="fire"
              title="Immediate Care Connect"
              description="Get matched with a licensed chiropractor in your area within 24 hours of your accident — no insurance hassle required."
            />
            <FeatureCard
              icon="⚡"
              accent="gold"
              title="Legal Resource Network"
              description="Access vetted personal injury attorneys, understand your rights, and navigate the claims process with confidence."
            />
            <FeatureCard
              icon="❄️"
              accent="ice"
              title="Community Support Hub"
              description="Connect with others who've been through it. Share experiences, find answers, and heal together."
            />
            <FeatureCard
              icon="📋"
              accent="fire"
              title="Documentation Tools"
              description="Track symptoms, appointments, and communications in one place to build a strong recovery and legal record."
            />
            <FeatureCard
              icon="💼"
              accent="ice"
              title="Provider Job Board"
              description="Chiropractors and allied health professionals — find accident-care-focused positions in your market."
            />
            <FeatureCard
              icon="📚"
              accent="gold"
              title="Education Library"
              description="Evidence-based articles on whiplash, spinal injury, recovery timelines, and chiropractic best practices."
            />
          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══════════════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-b from-black via-[#00000a] to-black">
        <div className="section">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-3">Simple Process</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
              Three Steps to{' '}
              <span className="text-gradient-ice">Recovery</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* connector line — desktop */}
            <div
              aria-hidden
              className="hidden md:block absolute top-10 left-[16.66%] right-[16.66%] h-[2px]"
              style={{ background: 'linear-gradient(to right, #DC2626, #F59E0B, #60A5FA)' }}
            />

            {[
              { step: '01', color: 'fire', title: 'Report Your Accident', body: "Tell us what happened. We'll ask a few quick questions to understand your situation and location." },
              { step: '02', color: 'gold', title: 'Get Matched', body: 'We connect you with qualified local chiropractors and relevant legal resources — free of charge.' },
              { step: '03', color: 'ice',  title: 'Begin Recovery', body: 'Attend your appointment, track your progress, and let us support you every step of the way.' },
            ].map(({ step, color, title, body }) => (
              <div key={step} className="flex flex-col items-center text-center relative">
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center font-display font-bold text-2xl mb-5 border-2 z-10 bg-black
                    ${color === 'fire' ? 'border-fire text-fire glow-fire' : ''}
                    ${color === 'gold' ? 'border-gold text-gold glow-gold' : ''}
                    ${color === 'ice'  ? 'border-ice  text-ice  glow-ice'  : ''}
                  `}
                >
                  {step}
                </div>
                <h3 className="font-display font-bold text-xl mb-2 text-white">{title}</h3>
                <p className="text-sm text-white/55 leading-relaxed max-w-xs">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ════════════════════════════════════════════════ */}
      <section className="py-20">
        <div className="section">
          <div
            className="rounded-3xl p-12 text-center relative overflow-hidden"
            style={{
              background:
                'linear-gradient(135deg, rgba(153,27,27,0.3) 0%, rgba(0,0,0,0.6) 50%, rgba(30,64,175,0.3) 100%)',
              border: '1px solid rgba(245,158,11,0.2)',
            }}
          >
            {/* Corner sparks */}
            <SparkIcon className="absolute top-6 left-6 w-6 h-6 text-fire opacity-60" />
            <SparkIcon className="absolute top-6 right-6 w-6 h-6 text-ice opacity-60" />
            <SparkIcon className="absolute bottom-6 left-6 w-6 h-6 text-ice opacity-60" />
            <SparkIcon className="absolute bottom-6 right-6 w-6 h-6 text-fire opacity-60" />

            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-4">Coming Soon</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
              We're Building Something{' '}
              <span className="text-gradient-fire-ice">Powerful</span>
            </h2>
            <p className="text-white/55 max-w-xl mx-auto mb-8 leading-relaxed">
              Join the waitlist and be first to access our full platform — provider matching, documentation tools, and community forums.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-cta text-base">
                <SparkIcon className="w-4 h-4" /> Join the Waitlist
              </Link>
              <Link to="/blog" className="btn-ghost text-base">
                Read Our Blog
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

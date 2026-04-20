import { useState, useEffect, useRef } from 'react'

/* ─── Section metadata ─────────────────────────────────────────────── */
const NAV_SECTIONS = [
  { id: 'privacy',    label: 'Privacy Policy',            icon: '🔒' },
  { id: 'terms',      label: 'Terms of Use',              icon: '📋' },
  { id: 'disclaimer', label: 'Disclaimer of Affiliation', icon: '⚠️' },
  { id: 'cookies',    label: 'Cookie Policy',             icon: '🍪' },
  { id: 'contact',    label: 'Data Requests',             icon: '✉️' },
]

const LAST_UPDATED = 'April 16, 2026'

/* ─── Intersection-observer hook to track active section ────────────── */
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const observers = []
    const map = {}

    ids.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          map[id] = entry.isIntersecting
          // Pick the first visible one
          const found = ids.find(k => map[k])
          if (found) setActive(found)
        },
        { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [ids])

  return active
}

/* ─── Section header ────────────────────────────────────────────────── */
function SectionHeading({ id, icon, title }) {
  return (
    <div id={id} className="scroll-mt-28 flex items-center gap-3 mb-6">
      <span className="text-2xl">{icon}</span>
      <h2 className="font-display font-bold text-2xl md:text-3xl text-white">{title}</h2>
      <div className="flex-1 h-px bg-gradient-to-r from-ice/40 to-transparent ml-2" />
    </div>
  )
}

/* ─── Highlighted callout box ───────────────────────────────────────── */
function CalloutBox({ color = 'ice', children }) {
  const styles = {
    ice:  'border-ice/30  bg-ice/5  text-ice',
    fire: 'border-fire/30 bg-fire/5 text-fire',
    gold: 'border-gold/30 bg-gold/5 text-gold',
  }
  return (
    <div className={`rounded-xl border-l-4 px-5 py-4 my-4 ${styles[color]}`}>
      {children}
    </div>
  )
}

/* ─── Warning line (fire red) ───────────────────────────────────────── */
function Warning({ children }) {
  return (
    <p className="flex items-start gap-2 text-fire text-sm font-semibold my-3">
      <span className="mt-0.5 shrink-0">⚠</span>
      <span>{children}</span>
    </p>
  )
}

/* ─── Bullet list ───────────────────────────────────────────────────── */
function BulletList({ items, color = 'ice' }) {
  const dot = {
    ice:  'bg-ice',
    fire: 'bg-fire',
    gold: 'bg-gold',
  }[color]
  return (
    <ul className="space-y-2 my-4">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-sm text-white/70">
          <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${dot}`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/* ─── Prose paragraph ───────────────────────────────────────────────── */
function P({ children, className = '' }) {
  return (
    <p className={`text-sm text-white/70 leading-relaxed my-3 ${className}`}>
      {children}
    </p>
  )
}

/* ─── Sub-heading ───────────────────────────────────────────────────── */
function H3({ children }) {
  return (
    <h3 className="font-display font-bold text-base text-white/90 mt-6 mb-2 uppercase tracking-wide">
      {children}
    </h3>
  )
}

/* ─── Main Legal page ───────────────────────────────────────────────── */
export default function Legal() {
  const ids = NAV_SECTIONS.map(s => s.id)
  const activeId = useActiveSection(ids)

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="pt-20 pb-20 min-h-screen">

      {/* ── Hero header ─────────────────────────────────────────────── */}
      <div className="relative overflow-hidden border-b border-white/10">
        {/* Background radial */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 100% at 50% 0%, rgba(30,64,175,0.18) 0%, transparent 70%)',
          }}
        />
        {/* Grid overlay */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),' +
              'linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex items-center gap-6">
          <img
            src="/logo.jpg"
            alt="Accident Care Co-op"
            className="w-14 h-14 rounded-full object-cover border-2 border-ice/40 shrink-0"
            style={{ boxShadow: '0 0 20px rgba(96,165,250,0.35)' }}
          />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-ice/70 mb-1">
              accidentcarechiropractic.net
            </p>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white leading-tight">
              Legal &amp;{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg,#60A5FA 0%,#1E40AF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Privacy
              </span>
            </h1>
            <p className="text-white/45 text-sm mt-2">
              Last updated: <span className="text-white/60">{LAST_UPDATED}</span>
            </p>
          </div>
        </div>
      </div>

      {/* ── Two-column layout ────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* ── LEFT: sticky nav ──────────────────────────────────────── */}
          <aside className="lg:w-56 xl:w-64 shrink-0">
            <div className="lg:sticky lg:top-24">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-3 px-1">
                Contents
              </p>
              <nav className="flex flex-row flex-wrap lg:flex-col gap-1">
                {NAV_SECTIONS.map(({ id, label, icon }) => (
                  <button
                    key={id}
                    onClick={() => scrollTo(id)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left
                                text-sm font-medium transition-all duration-150 w-full
                                ${activeId === id
                                  ? 'bg-ice/10 text-white border border-ice/30'
                                  : 'text-white/45 hover:text-white/80 hover:bg-white/5 border border-transparent'
                                }`}
                  >
                    <span className="text-base leading-none">{icon}</span>
                    <span className="leading-snug">{label}</span>
                    {activeId === id && (
                      <span
                        className="ml-auto w-1 h-1 rounded-full bg-ice shrink-0"
                        aria-hidden
                      />
                    )}
                  </button>
                ))}
              </nav>

              {/* Desktop "back to top" */}
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="hidden lg:flex items-center gap-2 mt-6 px-3 py-2 text-xs text-white/25
                           hover:text-white/50 transition-colors duration-150 w-full"
              >
                ↑ Back to top
              </button>
            </div>
          </aside>

          {/* ── RIGHT: content ────────────────────────────────────────── */}
          <main className="flex-1 min-w-0 space-y-14">

            {/* ══ 1. PRIVACY POLICY ══════════════════════════════════ */}
            <section>
              <SectionHeading id="privacy" icon="🔒" title="Privacy Policy" />

              <CalloutBox color="ice">
                <p className="font-semibold text-sm">
                  We collect only what we need to communicate with you.
                </p>
              </CalloutBox>

              <H3>Data We Collect</H3>
              <BulletList items={[
                'Name — to personalize communications and identify your account',
                'Email address — for notifications, responses, and account verification',
                'Professional credentials (optional) — for provider verification and job board features',
                'Message content — what you submit via contact or feature-suggestion forms',
                'Basic usage data — page visits and interactions collected without cookies by default',
              ]} />

              <H3>Why We Collect It</H3>
              <BulletList items={[
                'Community coordination and platform feature delivery',
                'Job board notifications and provider matching',
                'Resource update emails (only if you opt in)',
                'Responding to your messages or data requests',
              ]} />

              <H3>What We Don't Do</H3>
              <CalloutBox color="ice">
                <p className="font-bold text-sm">
                  We do not sell, trade, rent, or transfer your personal data to third parties
                  for marketing or commercial purposes — ever.
                </p>
              </CalloutBox>

              <H3>Data Retention</H3>
              <P>
                Your data is retained until you submit a deletion request, or until your account
                has been inactive for <strong className="text-white">2 years</strong>, whichever
                comes first. After that period, data is deleted within 30 days.
              </P>

              <H3>Security</H3>
              <P>
                All data in transit is protected by TLS/HTTPS encryption. We do not currently
                process payments on this platform; no payment card data is stored or transmitted.
                While we implement reasonable security measures, no system is 100% secure —
                please contact us immediately if you suspect unauthorized access.
              </P>

              <H3>Your Rights</H3>
              <BulletList items={[
                'Right to access — request a copy of the data we hold on you',
                'Right to correction — request correction of inaccurate information',
                'Right to deletion — request that your data be removed from our systems',
                'Right to portability — request your data in a common machine-readable format',
                'Right to withdraw consent — opt out of communications at any time',
              ]} />
            </section>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-white/10 via-ice/20 to-transparent" />

            {/* ══ 2. TERMS OF USE ════════════════════════════════════ */}
            <section>
              <SectionHeading id="terms" icon="📋" title="Terms of Use" />

              <CalloutBox color="ice">
                <p className="font-semibold text-sm">
                  Accident Care Co-op is a worker cooperative platform, not a clinical service
                  or medical provider.
                </p>
              </CalloutBox>

              <H3>Nature of the Platform</H3>
              <P>
                This site provides informational resources, a community job board, and
                referral coordination tools for accident care workers and the public. Nothing on
                this site constitutes medical, legal, or financial advice. Accessing this platform
                does not create a provider-patient or attorney-client relationship.
              </P>

              <H3>User-Generated Content</H3>
              <BulletList items={[
                'Job postings, comments, and form submissions are the sole responsibility of the submitting user',
                'By submitting content, you grant Accident Care Co-op a non-exclusive, royalty-free license to display it on the platform',
                'You represent that your content does not violate any applicable laws or third-party rights',
                'We reserve the right to remove content that violates these terms without notice',
              ]} />

              <H3>Moderation Policy</H3>
              <P>
                We moderate content for compliance with these terms, but we do not endorse,
                verify, or guarantee the accuracy of any employer listing, professional claim,
                or user-submitted information. Always independently verify providers and employers.
              </P>

              <Warning>
                This platform is not a substitute for qualified legal counsel. For employment disputes,
                contract review, or personal injury claims, consult a licensed attorney in your jurisdiction.
              </Warning>

              <H3>Prohibited Uses</H3>
              <BulletList color="fire" items={[
                'Submitting false or misleading provider or employer information',
                'Soliciting patients or clients in violation of applicable professional ethics rules',
                'Using the platform to send unsolicited commercial communications (spam)',
                'Attempting to gain unauthorized access to any part of the platform or its data',
                'Impersonating another person, entity, or credential',
              ]} />

              <H3>Limitation of Liability</H3>
              <P>
                To the fullest extent permitted by law, Accident Care Co-op and its operators
                shall not be liable for any indirect, incidental, consequential, or punitive damages
                arising from your use of this platform. Our aggregate liability shall not exceed
                the greater of $100 or the amount you paid us in the past 12 months (typically $0
                for free users).
              </P>
            </section>

            <div className="h-px bg-gradient-to-r from-white/10 via-ice/20 to-transparent" />

            {/* ══ 3. DISCLAIMER OF AFFILIATION ═══════════════════════ */}
            <section>
              <SectionHeading id="disclaimer" icon="⚠️" title="Disclaimer of Affiliation" />

              <CalloutBox color="gold">
                <p className="font-bold text-sm">
                  Accident Care Co-op is an independent worker cooperative resource
                  platform with no ownership, affiliation, or operational relationship with
                  any specific chiropractic clinic, chain, medical group, or healthcare entity.
                </p>
              </CalloutBox>

              <H3>Independence Statement</H3>
              <BulletList items={[
                'We are not affiliated with any specific chiropractic clinic or chain',
                'We are not affiliated with any hospital system, insurance company, or medical practice group',
                'We are not affiliated with any personal injury law firm or legal network',
                'Listing a provider or employer on our job board does not imply endorsement or partnership',
              ]} />

              <H3>Name & Branding</H3>
              <P>
                The name "Accident Care Chiropractic" and related domain names
                (accidentcarechiropractic.net/.shop/.store) are descriptive of the industry
                and geographic service area. Any similarity to an existing business name is
                coincidental and purely geographic or industry-descriptive in nature,
                and does not constitute endorsement of or affiliation with that entity.
              </P>

              <Warning>
                If you believe there is a trademark conflict or confusion with your business,
                please contact us directly. We will respond promptly and in good faith.
              </Warning>

              <H3>Provider Listings</H3>
              <P>
                Chiropractors, clinics, and other providers listed on this platform have
                submitted their own information. Inclusion does not imply vetting, certification,
                endorsement, or recommendation. Always verify credentials independently through
                your state's licensing board.
              </P>
            </section>

            <div className="h-px bg-gradient-to-r from-white/10 via-ice/20 to-transparent" />

            {/* ══ 4. COOKIE POLICY ═══════════════════════════════════ */}
            <section>
              <SectionHeading id="cookies" icon="🍪" title="Cookie Policy" />

              <CalloutBox color="ice">
                <p className="font-semibold text-sm">
                  We use essential cookies only. No tracking or advertising cookies are set
                  without your explicit consent.
                </p>
              </CalloutBox>

              <H3>Essential Cookies</H3>
              <P>
                Essential cookies are required for basic site functionality — for example,
                maintaining your session if you are logged in, or remembering your consent
                preferences. These cannot be disabled without breaking core site features.
              </P>

              <H3>Analytics & Tracking</H3>
              <P>
                We do not currently deploy analytics cookies (e.g., Google Analytics) or
                any third-party tracking pixels. If we introduce opt-in analytics in the future,
                you will be given a clear choice before any such cookies are set.
              </P>

              <BulletList items={[
                'No advertising or retargeting cookies',
                'No social media tracking pixels',
                'No fingerprinting or cross-site tracking technologies',
                'No sale of behavioral data derived from your visit',
              ]} />

              <H3>Managing Cookies</H3>
              <P>
                You can control and delete cookies through your browser settings at any time.
                Deleting essential cookies may affect site functionality. For instructions specific
                to your browser, refer to your browser's help documentation.
              </P>
            </section>

            <div className="h-px bg-gradient-to-r from-white/10 via-ice/20 to-transparent" />

            {/* ══ 5. CONTACT FOR DATA REQUESTS ═══════════════════════ */}
            <section>
              <SectionHeading id="contact" icon="✉️" title="Contact for Data Requests" />

              <P>
                To exercise any of your rights under this Privacy Policy — including requesting
                access to, correction of, export of, or deletion of your data — contact us
                directly using the information below. We will respond within{' '}
                <strong className="text-white">30 days</strong> of receiving a verifiable request.
              </P>

              <H3>How to Submit a Request</H3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-5">
                {[
                  {
                    icon: '🗑️',
                    label: 'Deletion Request',
                    sub: 'Remove all personal data associated with your submissions',
                    color: 'fire',
                  },
                  {
                    icon: '📤',
                    label: 'Data Export',
                    sub: 'Receive a copy of your data in JSON or CSV format',
                    color: 'ice',
                  },
                  {
                    icon: '✏️',
                    label: 'Correction Request',
                    sub: 'Update inaccurate personal information in our system',
                    color: 'gold',
                  },
                ].map(({ icon, label, sub, color }) => {
                  const border = { fire: 'border-fire/30', ice: 'border-ice/30', gold: 'border-gold/30' }[color]
                  const bg     = { fire: 'bg-fire/5',     ice: 'bg-ice/5',     gold: 'bg-gold/5'     }[color]
                  const text   = { fire: 'text-fire',     ice: 'text-ice',     gold: 'text-gold'     }[color]
                  return (
                    <div key={label} className={`rounded-xl border ${border} ${bg} p-4`}>
                      <div className="text-2xl mb-2">{icon}</div>
                      <p className={`font-bold text-sm ${text} mb-1`}>{label}</p>
                      <p className="text-xs text-white/45 leading-relaxed">{sub}</p>
                    </div>
                  )
                })}
              </div>

              <CalloutBox color="ice">
                <p className="text-sm">
                  Contact us via the{' '}
                  <a
                    href="/contact"
                    className="font-semibold text-white underline underline-offset-2 hover:text-ice transition-colors"
                  >
                    Contact page
                  </a>{' '}
                  and select <strong>"General question"</strong> or email us directly at{' '}
                  <strong className="text-white">privacy@accidentcarechiropractic.net</strong>{' '}
                  with the subject line matching your request type (e.g., "Data Deletion Request").
                </p>
              </CalloutBox>

              <H3>What to Include</H3>
              <BulletList items={[
                'The email address associated with your submission(s)',
                'The type of request (deletion, export, correction)',
                'Any relevant details to help us locate your records',
                'For corrections: the specific inaccuracy and the correct information',
              ]} />

              <P>
                We may ask for additional verification to confirm your identity before
                fulfilling a request. This is to protect your data from unauthorized
                deletion or disclosure.
              </P>
            </section>

            {/* ── Footer note ────────────────────────────────────────── */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 mt-8">
              <p className="text-xs text-white/35 leading-relaxed mb-2">
                <strong className="text-white/50">Note for legal counsel:</strong>{' '}
                This document is a plain-language draft intended for public readability during
                our launch phase. A formally reviewed version will replace this document before
                we process any commercial transactions or expand data collection beyond basic
                contact and platform-use data.
              </p>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                <p className="text-[11px] text-white/25">
                  Last updated: {LAST_UPDATED} · Accident Care Co-op
                </p>
                <p className="text-[10px] text-white/20 tracking-wide">
                  an EIS build{' '}
                  <span role="img" aria-label="orange circle">🟠</span>
                </p>
              </div>
            </div>

          </main>
        </div>
      </div>
    </div>
  )
}

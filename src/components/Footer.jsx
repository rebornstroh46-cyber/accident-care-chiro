import { Link } from 'react-router-dom'

const year = new Date().getFullYear()

const links = [
  { to: '/blog',        label: 'Blog' },
  { to: '/resources',   label: 'Resources' },
  { to: '/jobs',        label: 'Job Board' },
  { to: '/contact',     label: 'Contact' },
  { to: '/about-co-op', label: 'About the Co-op' },
  { to: '/founder',     label: 'The Founder' },
  { to: '/legal',       label: 'Legal & Privacy' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black">
      {/* Fire-Ice top line */}
      <div className="divider-fire-ice" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/logo.jpg"
                alt="logo"
                className="h-12 w-12 rounded-full object-cover border border-fire/40"
              />
              <div>
                <p className="font-display font-bold text-lg text-gradient-fire-ice">Accident Care Co-op</p>
                <p className="text-xs text-white/40 uppercase tracking-widest">accidentcarechiropractic.net</p>
              </div>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Connecting accident victims with quality chiropractic care, resources, and support.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-4">Navigation</h4>
            <ul className="space-y-2">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-white/60 hover:text-gold transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Store links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-4">Our Platforms</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://accidentcarechiropractic.shop"
                  className="text-sm text-white/60 hover:text-fire transition-colors duration-150 flex items-center gap-2"
                >
                  <span className="inline-block w-2 h-2 rounded-full bg-fire" />
                  Merch Store (.shop)
                </a>
              </li>
              <li>
                <a
                  href="https://accidentcarechiropractic.store"
                  className="text-sm text-white/60 hover:text-ice transition-colors duration-150 flex items-center gap-2"
                >
                  <span className="inline-block w-2 h-2 rounded-full bg-ice" />
                  Apps &amp; Tools (.store)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>&copy; {year} Accident Care Co-op. All rights reserved.</p>
            <Link to="/legal" className="hover:text-ice transition-colors duration-150 underline underline-offset-2">
              Legal &amp; Privacy
            </Link>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <p className="text-center sm:text-right max-w-sm">
              <strong className="text-white/50">Disclaimer:</strong>{' '}
              Not affiliated with any specific clinical entity. This platform provides general information only and does not constitute medical or legal advice.
            </p>
            <p className="text-[10px] text-white/20 tracking-wide">
              an EIS build{' '}
              <span role="img" aria-label="orange circle">🟠</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

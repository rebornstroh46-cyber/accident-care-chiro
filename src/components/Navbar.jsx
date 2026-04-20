import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'

const navItems = [
  { to: '/blog',        label: 'Blog' },
  { to: '/resources',   label: 'Resources' },
  { to: '/jobs',        label: 'Job Board' },
  { to: '/about-co-op', label: 'About' },
  { to: '/contact',     label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-md border-b border-white/10 shadow-[0_4px_30px_rgba(220,38,38,0.15)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo + wordmark */}
          <Link to="/" className="flex items-center gap-3 group" onClick={() => setMobileOpen(false)}>
            <img
              src="/logo.jpg"
              alt="Accident Care Co-op logo"
              className="h-10 w-10 rounded-full object-cover border-2 border-fire/60
                         group-hover:border-gold transition-colors duration-200
                         drop-shadow-[0_0_8px_rgba(220,38,38,0.7)]"
            />
            <div className="leading-tight">
              <span className="block font-display font-bold text-lg tracking-wide text-gradient-fire-ice">
                Accident Care
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                Co-op
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn-cta text-sm px-5 py-2">
              Get Help Now
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 group"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span className={`block h-0.5 w-6 bg-white transition-all duration-200 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 w-6 bg-white transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-6 bg-white transition-all duration-200 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-black/95 backdrop-blur-md border-t border-white/10 px-4 py-6 flex flex-col gap-4">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `text-base font-medium py-2 border-b border-white/10 ${isActive ? 'text-gold' : 'text-white/70 hover:text-white'}`
              }
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-cta mt-2 justify-center" onClick={() => setMobileOpen(false)}>
            Get Help Now
          </Link>
        </div>
      </div>
    </header>
  )
}

import { Link } from 'react-router-dom'

const jobs = [
  {
    id: 1,
    title: 'Accident-Focused Chiropractor',
    type: 'Full-Time',
    typeColor: 'fire',
    location: 'Dallas, TX',
    specialty: 'Personal Injury',
    posted: '3 days ago',
    description: 'Busy PI clinic seeking an experienced DC comfortable with med-legal documentation and high-volume accident caseload.',
  },
  {
    id: 2,
    title: 'Chiropractic Associate — PI Practice',
    type: 'Part-Time',
    typeColor: 'ice',
    location: 'Atlanta, GA',
    specialty: 'Spinal Rehab',
    posted: '5 days ago',
    description: 'Established practice looking for a part-time associate to handle overflow from auto-accident referral network.',
  },
  {
    id: 3,
    title: 'Medical Case Manager — Chiro/Legal',
    type: 'Remote',
    typeColor: 'gold',
    location: 'Remote (US)',
    specialty: 'Case Management',
    posted: '1 week ago',
    description: 'Coordinate care between chiropractic providers and PI law firms. Requires clinical background and strong organizational skills.',
  },
  {
    id: 4,
    title: 'Chiropractic Office Manager',
    type: 'Full-Time',
    typeColor: 'fire',
    location: 'Phoenix, AZ',
    specialty: 'Office Admin',
    posted: '1 week ago',
    description: 'PI-focused chiropractic clinic seeking an experienced office manager to oversee billing, scheduling, and lien management.',
  },
  {
    id: 5,
    title: 'Physical Therapy Aide — Accident Clinic',
    type: 'Full-Time',
    typeColor: 'ice',
    location: 'Miami, FL',
    specialty: 'Physical Therapy',
    posted: '2 weeks ago',
    description: 'Support licensed therapists in a high-energy accident recovery center. Great entry point into the PI healthcare space.',
  },
  {
    id: 6,
    title: 'Medical Biller — Personal Injury Specialization',
    type: 'Remote',
    typeColor: 'gold',
    location: 'Remote (US)',
    specialty: 'Billing & Coding',
    posted: '2 weeks ago',
    description: 'Expert-level PI billing professional needed for multi-state chiropractic group. ICD-10 and lien billing experience required.',
  },
]

const typeColor = {
  fire: 'text-fire border-fire/40 bg-fire/10',
  ice:  'text-ice  border-ice/40  bg-ice/10',
  gold: 'text-gold border-gold/40 bg-gold/10',
}

export default function JobBoard() {
  return (
    <div className="pt-24 pb-20">
      <div className="section">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-3">Career Opportunities</p>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-white mb-4">
            Job <span className="text-gradient-fire-ice">Board</span>
          </h1>
          <p className="text-white/50 max-w-xl mx-auto">
            Accident-care-focused positions for chiropractors, allied health professionals, and support staff.
          </p>
        </div>

        {/* Post a job CTA */}
        <div className="flex justify-center mb-10">
          <Link to="/contact" className="btn-cta">
            Post a Job Opening
          </Link>
        </div>

        {/* Job listings */}
        <div className="space-y-4">
          {jobs.map(job => (
            <div key={job.id} className="card p-6 md:p-8 group cursor-pointer">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`badge border text-[10px] ${typeColor[job.typeColor]}`}>
                      {job.type}
                    </span>
                    <span className="text-xs text-white/30 uppercase tracking-wider">{job.specialty}</span>
                  </div>
                  <h2 className="font-display font-bold text-xl text-white mb-1 group-hover:text-gold transition-colors duration-150">
                    {job.title}
                  </h2>
                  <p className="text-sm text-white/40 mb-3">📍 {job.location} · {job.posted}</p>
                  <p className="text-sm text-white/55 leading-relaxed">{job.description}</p>
                </div>
                <div className="flex md:flex-col items-center md:items-end gap-3 shrink-0">
                  <button className="btn-ghost text-sm px-5 py-2">
                    Apply Now
                  </button>
                  <p className="text-xs text-white/25">Full details coming soon</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Alert signup */}
        <div className="mt-16 text-center">
          <div
            className="inline-block rounded-2xl p-8 text-center"
            style={{ background: 'linear-gradient(135deg, rgba(220,38,38,0.08), rgba(96,165,250,0.08))', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            <p className="text-white/60 mb-4">
              More positions are added weekly.{' '}
              <Link to="/contact" className="text-gold hover:underline font-semibold">
                Sign up for job alerts →
              </Link>
            </p>
            <p className="text-xs text-white/25">
              Are you a provider or clinic? <Link to="/contact" className="text-white/50 hover:text-gold">Post a free listing during our beta period.</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

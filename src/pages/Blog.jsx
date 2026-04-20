import { Link } from 'react-router-dom'

const posts = [
  {
    id: 1,
    category: 'Recovery',
    categoryColor: 'fire',
    title: 'What to Do in the First 72 Hours After an Auto Accident',
    excerpt: 'The first three days are critical. Learn the steps that protect both your health and your legal rights after a collision.',
    date: 'Apr 10, 2026',
    readTime: '5 min read',
  },
  {
    id: 2,
    category: 'Chiropractic',
    categoryColor: 'ice',
    title: 'Whiplash 101: Understanding the Most Common Accident Injury',
    excerpt: 'Whiplash is often invisible on X-rays but deeply felt. We break down the mechanism, symptoms, and evidence-based treatment options.',
    date: 'Apr 5, 2026',
    readTime: '7 min read',
  },
  {
    id: 3,
    category: 'Legal',
    categoryColor: 'gold',
    title: "Personal Injury Claims: What Your Chiropractor's Notes Mean for Your Case",
    excerpt: "Proper clinical documentation can make or break a PI settlement. Here's what to ask your provider to include.",
    date: 'Mar 28, 2026',
    readTime: '6 min read',
  },
  {
    id: 4,
    category: 'Recovery',
    categoryColor: 'fire',
    title: 'Cervical Spine Injuries: When to Seek Immediate Care',
    excerpt: 'Not all neck pain is equal. Recognize the warning signs that demand urgent evaluation after a car accident.',
    date: 'Mar 20, 2026',
    readTime: '4 min read',
  },
  {
    id: 5,
    category: 'Chiropractic',
    categoryColor: 'ice',
    title: 'Spinal Decompression Therapy After an Accident: Is It Right for You?',
    excerpt: 'An overview of non-surgical decompression, who benefits most, and what the research actually says.',
    date: 'Mar 12, 2026',
    readTime: '8 min read',
  },
  {
    id: 6,
    category: 'Community',
    categoryColor: 'gold',
    title: 'Survivors Share: Real Recovery Stories from Accident Victims',
    excerpt: 'Three people. Three accidents. Three paths back to health. Their stories might be yours.',
    date: 'Mar 4, 2026',
    readTime: '9 min read',
  },
]

const colorMap = {
  fire: 'text-fire bg-fire/10 border-fire/30',
  ice:  'text-ice  bg-ice/10  border-ice/30',
  gold: 'text-gold bg-gold/10 border-gold/30',
}

export default function Blog() {
  return (
    <div className="pt-24 pb-20">
      <div className="section">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-3">Knowledge Base</p>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-white mb-4">
            The <span className="text-gradient-fire-ice">Blog</span>
          </h1>
          <p className="text-white/50 max-w-xl mx-auto">
            Evidence-based articles on recovery, chiropractic care, legal guidance, and community stories.
          </p>
        </div>

        {/* Posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map(post => (
            <article key={post.id} className="card p-6 flex flex-col group cursor-pointer">
              <div className="flex items-center justify-between mb-4">
                <span className={`badge border text-[10px] ${colorMap[post.categoryColor]}`}>
                  {post.category}
                </span>
                <span className="text-xs text-white/30">{post.readTime}</span>
              </div>
              <h2 className="font-display font-bold text-lg text-white mb-3 group-hover:text-gold transition-colors duration-150 leading-snug">
                {post.title}
              </h2>
              <p className="text-sm text-white/50 leading-relaxed flex-1">{post.excerpt}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-white/30">{post.date}</span>
                <span className="text-xs font-semibold text-gold group-hover:underline">Read more →</span>
              </div>
            </article>
          ))}
        </div>

        {/* Coming soon note */}
        <div className="mt-16 text-center">
          <div className="inline-block rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-6">
            <p className="text-white/40 text-sm">
              Full blog launching soon. New articles drop weekly.{' '}
              <Link to="/contact" className="text-gold hover:underline">Join the waitlist</Link>{' '}
              to get notified.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

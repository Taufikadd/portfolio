import { motion } from 'framer-motion'

const posts = [
  {
    tag: 'Web Dev · May 2025',
    title: 'Building performant React apps with Rust',
    desc: 'How I cut bundle size by 60% using WebAssembly and why it matters for modern web development.',
    span: 'half',
  },
  {
    tag: 'CSS · Apr 2025',
    title: 'The dark mode pattern I use everywhere',
    desc: 'A simple, scalable approach to theming with CSS custom properties and no runtime JavaScript overhead.',
    span: 'half',
  },
  {
    tag: 'Career · Mar 2025',
    title: 'From UX designer to full-stack developer — my 3-year journey',
    desc: 'What I learned transitioning from design to code, and why every developer should understand both sides of the product.',
    span: 'full',
  },
]

export default function Blog() {
  return (
    <section className="section" id="blog">
      <div className="section-header">
        <span className="section-num">04</span>
        <span className="section-title">Blog</span>
      </div>
      <div className="work-grid">
        {posts.map((post, i) => (
          <motion.div
            key={post.title}
            className={`project-card ${post.span}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="card-body">
              <div className="card-tag">{post.tag}</div>
              <div className="card-title">{post.title}</div>
              <div className="card-desc">{post.desc}</div>
              <div className="card-links">
                <a href="#" className="card-link" target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  Read
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

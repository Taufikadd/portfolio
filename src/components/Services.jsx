import { motion } from 'framer-motion'

const services = [
  {
    name: 'Product design',
    desc: 'End-to-end design from brief to handoff. Wireframes, high-fidelity screens, and interactive prototypes that development teams love to build from.',
    icon: <svg viewBox="0 0 18 18"><circle cx="9" cy="9" r="7"/><path d="M9 5v4l3 2"/></svg>,
  },
  {
    name: 'UX research',
    desc: 'User interviews, usability testing, card sorting, and synthesis. I surface the insight that shifts the strategy, not just the data.',
    icon: <svg viewBox="0 0 18 18"><path d="M3 9a6 6 0 1 0 12 0A6 6 0 0 0 3 9z"/><path d="M9 3c-2.5 2-2.5 10 0 12M9 3c2.5 2 2.5 10 0 12M3 9h12"/></svg>,
  },
  {
    name: 'Design systems',
    desc: 'Scalable component libraries with clear documentation. Built in Figma and coded in tokens — so design and dev stay in sync as products grow.',
    icon: <svg viewBox="0 0 18 18"><rect x="2" y="2" width="6" height="6" rx="1"/><rect x="10" y="2" width="6" height="6" rx="1"/><rect x="2" y="10" width="6" height="6" rx="1"/><rect x="10" y="10" width="6" height="6" rx="1"/></svg>,
  },
  {
    name: 'Content strategy',
    desc: 'Information architecture, user flows, and UX copy. Words are design — I treat them that way.',
    icon: <svg viewBox="0 0 18 18"><path d="M3 4h12M3 9h8M3 14h5"/></svg>,
  },
  {
    name: 'Design audits',
    desc: 'A structured review of your existing product — identifying friction, inconsistency, and quick wins with a prioritised action plan.',
    icon: <svg viewBox="0 0 18 18"><path d="M9 2L2 7v9h5v-5h4v5h5V7z"/></svg>,
  },
  {
    name: 'Workshops',
    desc: 'Facilitated design sprints, journey mapping sessions, and alignment workshops for cross-functional teams.',
    icon: <svg viewBox="0 0 18 18"><path d="M9 2v14M2 9h14"/></svg>,
  },
]

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="section-header">
        <span className="section-num">03</span>
        <span className="section-title">What I do</span>
      </div>
      <div className="services-grid">
        {services.map((s, i) => (
          <motion.div
            key={s.name}
            className="service-card"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 0.4, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="service-icon">{s.icon}</div>
            <div className="service-name">{s.name}</div>
            <div className="service-desc">{s.desc}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

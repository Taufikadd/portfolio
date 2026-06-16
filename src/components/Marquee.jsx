import { motion } from 'framer-motion'

const items = [
  'UX design', 'User research', 'Figma', 'Interaction design',
  'Design systems', 'Prototyping', 'Fintech', 'SaaS', 'Mobile',
  'Usability testing', 'Information architecture', 'Product strategy'
]

export default function Marquee() {
  const doubled = [...items, ...items, ...items, ...items]

  return (
    <div className="marquee-wrap">
      <motion.div
        className="marquee-track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="marquee-item">{item}</span>
        ))}
      </motion.div>
    </div>
  )
}

import { motion } from 'framer-motion'

const groups = [
  {
    label: 'Expertise',
    items: [
      'Web development & strategy',
      'Full-stack end-to-end',
      'Design systems',
      'Performance optimisation',
      'Prototyping & usability testing',
    ],
  },
  {
    label: 'Toolset',
    items: ['Figma', 'Canva', 'Arduino Uno', 'Word', 'Terminal', 'VS Code'],
  },
  {
    label: 'Tech Stack',
    items: [
      'HTML5 • CSS3 • JavaScript',
      'React.js • Tailwind • Node.js',
      'Makalah & tugas sekolah',
      'Editing Canva',
    ],
  },
]

export default function AboutMeta() {
  return (
    <div className="about-meta">
      {groups.map((group, gi) => (
        <motion.div
          key={group.label}
          className="meta-group"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.5, delay: gi * 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="meta-label">{group.label}</div>
          <div className="meta-items">
            {group.items.map((item, i) => (
              <motion.span
                key={item}
                className="meta-item"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: gi * 0.1 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

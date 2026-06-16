import { motion } from 'framer-motion'

const clients = ['Stripe', 'Monzo', 'Deliveroo', 'HSBC', 'Figma', 'Notion']

export default function Clients() {
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 5vw 100px' }}>
      <motion.div
        className="clients-row"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {clients.map((name, i) => (
          <motion.div
            key={name}
            className="client-name"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            {name}
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

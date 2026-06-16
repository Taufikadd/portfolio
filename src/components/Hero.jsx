import { motion } from 'framer-motion'

export default function Hero() {
  const staggerWords = "Make your dream website come true now.".split(' ')

  return (
    <section id="hero">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="hero-eyebrow">
          <span className="avail-dot" />
          Available for projects — Q4 2024
        </div>

        <h1 className="hero-headline">
          Bikin Website? Bayar Hosting Cuma <span className="accent-word">50%! </span>
          <br />
          <span className="stagger-text">
            {staggerWords.map((word, i) => (
              <motion.span
                key={i}
                className="stagger-word"
                initial={{ opacity: 0, y: 24, rotateX: 20 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                style={{ display: 'inline-block', marginRight: word.endsWith('.') ? 0 : '0.25em' }}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          #Web developer specialising in fintech, SaaS, and data-heavy products.
          I turn dense workflows into interfaces people actually enjoy.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <a href="#work" className="btn-primary">
            View selected work
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.5 7h9M8 3.5L11.5 7 8 10.5"/>
            </svg>
          </a>
          <a href="#contact" className="btn-secondary">Or say hello →</a>
        </motion.div>
      </motion.div>
    </section>
  )
}

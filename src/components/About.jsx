import { useState } from 'react'
import { motion } from 'framer-motion'
import CountUp from './CountUp'
import AboutMeta from './AboutMeta'
import AboutModal from './AboutModal'

export default function About() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <section className="section" id="about">
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="section-header">
          <span className="section-num">02</span>
          <span className="section-title">About</span>
        </div>
        <div className="about-grid">
          <motion.div
            className="about-image"
            id="aboutImage"
            onClick={() => setModalOpen(true)}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src="/img-wa1.jpeg" alt="Portrait" />
          </motion.div>

          <div className="about-content">
            <motion.p
              className="about-bio"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              Hai, perkenalkan nama saya <strong>Taufik Rohman</strong>.
              Saya berusia <CountUp target={16} /> tahun dan sangat menyukai dunia project serta pembuatan website.
              <br /><br />
              Saya sudah aktif di bidang ini selama <strong>3 tahun</strong>, sejak 12 Januari 2023.
              Awalnya saya ragu-ragu saat pertama kali membuat project, namun seiring waktu saya mulai mencintai dunia coding.
              Saya belajar dari YouTube, terutama channel <strong>WPU (Web Programming UNPAS)</strong>, yang sangat membantu perjalanan saya.
              <br /><br />
              Setiap hari adalah kesempatan untuk belajar hal baru. Saya percaya <em>konsistensi adalah kunci</em> untuk terus berkembang.
            </motion.p>

            <AboutMeta />
          </div>
        </div>
      </motion.div>

      <AboutModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  )
}

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  const [toast, setToast] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setToast(true)
    e.target.reset()
    setTimeout(() => setToast(false), 3500)
  }

  return (
    <section className="section" id="contact">
      <div className="section-header">
        <span className="section-num">05</span>
        <span className="section-title">Get in touch</span>
      </div>
      <div className="contact-wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="contact-big">
            Let&apos;s make something <a href="mailto:alex@example.com">worth looking at.</a>
          </div>
          <p className="contact-note">
            Whether it&apos;s a project, a conversation, or just a question — my inbox is genuinely open.
            I typically reply within 24 hours.<br /><br />
            For urgent briefs: <strong>alex@example.com</strong>
          </p>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="form-field">
            <label className="form-label" htmlFor="name">Your name</label>
            <input className="form-input" id="name" type="text" placeholder="Jane Smith" autoComplete="name" />
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="email">Email address</label>
            <input className="form-input" id="email" type="email" placeholder="jane@company.com" autoComplete="email" />
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="message">What&apos;s on your mind?</label>
            <textarea className="form-textarea" id="message" placeholder="Tell me about your project, timeline, or just say hi." />
          </div>
          <button type="submit" className="form-submit">Send message</button>
        </motion.form>
      </div>

      <div id="toast" className={toast ? 'show' : ''}>
        Message sent — I&apos;ll be in touch soon.
      </div>
    </section>
  )
}

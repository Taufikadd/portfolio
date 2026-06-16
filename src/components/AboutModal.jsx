import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function AboutModal({ open, onClose }) {
  const videoRef = useRef(null)

  useEffect(() => {
    if (open && videoRef.current) {
      videoRef.current.play().catch(() => {})
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape' && open) onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  function handleClose() {
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => { if (e.target === e.currentTarget) handleClose() }}
        >
          <motion.div
            className="modal-content"
            initial={{ scale: 0.92, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <button className="modal-close" onClick={handleClose} aria-label="Close">
              <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div className="modal-media">
              <video ref={videoRef} className="modal-video" src="/mp4/mp4.mp4" loop playsInline />
            </div>
            <div className="modal-info">
              <div className="modal-role">PKL</div>
              <div className="modal-name">Taufik Rohman</div>
              <div className="modal-desc">Datang untuk belajar, pulang membawa pengalaman.</div>
              <div className="modal-stats">
                <div className="modal-stat">
                  <span className="modal-stat-num">6+</span>
                  <span className="modal-stat-label">7 2026</span>
                </div>
                <div className="modal-stat">
                  <span className="modal-stat-num">18+</span>
                  <span className="modal-stat-label">18 12 2026</span>
                </div>
                <div className="modal-stat">
                  <span className="modal-stat-num">6</span>
                  <span className="modal-stat-label">Months</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

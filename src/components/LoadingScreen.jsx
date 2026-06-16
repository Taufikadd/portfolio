import { useState, useEffect, useRef } from 'react'

export default function LoadingScreen({ onFinish }) {
  const [fadeOut, setFadeOut] = useState(false)
  const [show, setShow] = useState(true)
  const videoRef = useRef(null)
  const skipTimer = useRef(null)

  useEffect(() => {
    skipTimer.current = setTimeout(() => {
      handleFinish()
    }, 4000)

    return () => clearTimeout(skipTimer.current)
  }, [])

  function handleFinish() {
    clearTimeout(skipTimer.current)
    setFadeOut(true)
    setTimeout(() => {
      setShow(false)
      if (onFinish) onFinish()
    }, 600)
  }

  return show ? (
    <div className={`loading-screen ${fadeOut ? 'fade-out' : ''}`}>
      <video
        ref={videoRef}
        className="loading-video"
        src="/mp4/loding-sreen.mp4"
        autoPlay
        muted
        playsInline
        onEnded={handleFinish}
      />
      <div className="loading-overlay" />
      <button className="loading-skip" onClick={handleFinish}>
        Skip &#8594;
      </button>
      <div className="loading-bar-wrap">
        <div className="loading-bar" />
      </div>
    </div>
  ) : null
}

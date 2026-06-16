import { useEffect, useState } from 'react'

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let timer
    function handleMove(e) {
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)
      clearTimeout(timer)
      timer = setTimeout(() => setVisible(false), 500)
    }
    function handleLeave() {
      setVisible(false)
    }
    document.addEventListener('mousemove', handleMove)
    document.addEventListener('mouseleave', handleLeave)
    return () => {
      document.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <div
      className={`cursor-glow${visible ? ' visible' : ''}`}
      style={{ left: pos.x, top: pos.y }}
    />
  )
}

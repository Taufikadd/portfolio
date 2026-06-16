import { useEffect, useRef } from 'react'

export function useAnimatedFavicon() {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = '/faicons.jpg'

    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = 32
      canvas.height = 32
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const link = document.querySelector("link[rel*='icon']") || document.createElement('link')
      link.rel = 'icon'
      if (!link.parentNode) document.head.appendChild(link)

      let start = performance.now()

      function animate(now) {
        const elapsed = (now - start) / 1000
        const pulse = 0.6 + 0.4 * Math.sin(elapsed * 2.5)
        const hue = (elapsed * 30) % 360

        ctx.clearRect(0, 0, 32, 32)
        ctx.globalAlpha = pulse
        ctx.drawImage(img, 0, 0, 32, 32)

        ctx.globalAlpha = 0.2 + 0.15 * Math.sin(elapsed * 3)
        ctx.globalCompositeOperation = 'source-atop'
        ctx.fillStyle = `hsla(${hue}, 80%, 60%, 0.35)`
        ctx.fillRect(0, 0, 32, 32)

        ctx.globalAlpha = 1
        ctx.globalCompositeOperation = 'source-over'

        link.href = canvas.toDataURL()
        rafRef.current = requestAnimationFrame(animate)
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])
}

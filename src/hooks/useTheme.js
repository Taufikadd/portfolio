import { useState, useEffect, useCallback } from 'react'

export function useTheme() {
  const [theme, setThemeState] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = useCallback(async () => {
    const next = theme === 'dark' ? 'light' : 'dark'

    async function apply() {
      setThemeState(next)
      localStorage.setItem('theme', next)
    }

    if (document.startViewTransition) {
      await document.startViewTransition(apply).ready
    } else {
      apply()
    }
  }, [theme])

  return { theme, toggleTheme }
}

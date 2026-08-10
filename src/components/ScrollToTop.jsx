import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Force scroll to top on route change
    const forceScrollToTop = () => {
      window.scrollTo(0, 0)
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
      
      // Target #root specifically
      const root = document.getElementById('root')
      if (root) root.scrollTop = 0
      
      // Also reset any potential scroll containers
      document.querySelectorAll('[style*="overflow"]').forEach(el => {
        if (el.scrollTop > 0) el.scrollTop = 0
      })
    }

    // Immediate reset
    forceScrollToTop()

    // Reset after render
    const timer = setTimeout(forceScrollToTop, 0)
    const timer2 = setTimeout(forceScrollToTop, 100)

    return () => {
      clearTimeout(timer)
      clearTimeout(timer2)
    }
  }, [pathname])

  return null
}
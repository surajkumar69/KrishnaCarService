import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ScrollToHashElement = () => {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (hash) {
      // Wait a tiny bit for the page content to mount
      const id = hash.replace('#', '')
      const timeout = setTimeout(() => {
        const element = document.getElementById(id)
        if (element) {
          const offset = 90
          const bodyRect = document.body.getBoundingClientRect().top
          const elementRect = element.getBoundingClientRect().top
          const elementPosition = elementRect - bodyRect
          const offsetPosition = elementPosition - offset

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth',
          })
        }
      }, 150)

      return () => clearTimeout(timeout)
    } else {
      // Scroll to top if no hash
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [hash, pathname])

  return null
}

export default ScrollToHashElement

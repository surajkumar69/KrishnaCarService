import React, { useState, useEffect } from 'react'
import { motion as framerMotion, AnimatePresence as FramerAnimatePresence } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Phone, MessageCircle } from 'lucide-react'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', target: 'hero' },
    { name: 'About', target: 'about' },
    { name: 'Services', target: 'services' },
    { name: 'Fleet', target: 'fleet' },
    { name: 'Why Choose Us', target: 'why-choose-us' },
    { name: 'Testimonials', target: 'testimonials' },
    { name: 'FAQ', target: 'faq' },
    { name: 'Contact', target: 'contact' },
  ]

  // Intersection Observer to highlight active section on scroll
  useEffect(() => {
    if (location.pathname !== '/') return

    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -50% 0px', // Trigger when section occupies the center of the screen
      threshold: 0,
    }

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    navLinks.forEach((link) => {
      const el = document.getElementById(link.target)
      if (el) observer.observe(el)
    })

    return () => {
      navLinks.forEach((link) => {
        const el = document.getElementById(link.target)
        if (el) observer.unobserve(el)
      })
    }
  }, [location.pathname])

  const handleNavLinkClick = (e, targetId) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)

    if (location.pathname !== '/') {
      // Redirect to home first, then scroll
      navigate(`/#${targetId}`)
    } else {
      const element = document.getElementById(targetId)
      if (element) {
        // Calculate offset for sticky navbar (20px buffer + height of navbar 80px = 100px)
        const offset = 90
        const bodyRect = document.body.getBoundingClientRect().top
        const elementRect = element.getBoundingClientRect().top
        const elementPosition = elementRect - bodyRect
        const offsetPosition = elementPosition - offset

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        })
        
        // Update hash in URL
        window.history.pushState(null, '', `/#${targetId}`)
        setActiveSection(targetId)
      }
    }
  }

  const whatsappNumber = '918210620168'

  return (
    <framerMotion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-primary/80 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3" onClick={(e) => handleNavLinkClick(e, 'hero')}>
            <framerMotion.div
              whileHover={{ scale: 1.05 }}
              className="text-xl md:text-2xl font-bold font-outfit gradient-text tracking-wide flex items-center space-x-2"
            >
              <span>KRISHNA CAR SERVICE</span>
            </framerMotion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`/#${link.target}`}
                onClick={(e) => handleNavLinkClick(e, link.target)}
                className={`text-sm font-semibold transition-all duration-300 relative py-2 ${
                  activeSection === link.target && location.pathname === '/'
                    ? 'text-accent'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {link.name}
                {activeSection === link.target && location.pathname === '/' && (
                  <framerMotion.span
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent to-yellow-500 rounded-full"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Right Side Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <framerMotion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-xs py-2 px-5 font-bold tracking-wide"
              onClick={(e) => handleNavLinkClick(e, 'contact')}
            >
              Book Now
            </framerMotion.button>
            <framerMotion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-bold py-2.5 px-5 rounded-full shadow-lg shadow-green-500/20 transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </framerMotion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white hover:text-accent transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <FramerAnimatePresence>
        {isMobileMenuOpen && (
          <framerMotion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-primary/95 border-b border-white/10 backdrop-blur-2xl"
          >
            <div className="px-4 py-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={`/#${link.target}`}
                  onClick={(e) => handleNavLinkClick(e, link.target)}
                  className={`block text-base font-semibold py-2 px-3 rounded-lg transition-colors ${
                    activeSection === link.target && location.pathname === '/'
                      ? 'bg-accent/10 text-accent'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 grid grid-cols-2 gap-3">
                <button
                  className="w-full btn-primary text-sm py-3 font-bold"
                  onClick={(e) => handleNavLinkClick(e, 'contact')}
                >
                  Book Now
                </button>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-1.5 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-full shadow-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">WhatsApp</span>
                </a>
              </div>
            </div>
          </framerMotion.div>
        )}
      </FramerAnimatePresence>
    </framerMotion.nav>
  )
}

export default Navbar

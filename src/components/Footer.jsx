import React from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { Car, Phone, Mail, MapPin, MessageCircle, ArrowUp } from 'lucide-react'

const Footer = () => {
  const whatsappNumber = '918210620168'
  const phoneNumber = '+918210620168'
  const location = useLocation()

  const scrollToSection = (e, targetId) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      window.location.href = `/#${targetId}`
    } else {
      const element = document.getElementById(targetId)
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
    }
  }

  const quickLinks = [
    { name: 'Home', target: 'hero' },
    { name: 'About', target: 'about' },
    { name: 'Services', target: 'services' },
    { name: 'Fleet', target: 'fleet' },
    { name: 'Why Choose Us', target: 'why-choose-us' },
    { name: 'Testimonials', target: 'testimonials' },
    { name: 'FAQ', target: 'faq' },
    { name: 'Contact', target: 'contact' },
  ]

  const services = [
    'Airport Pickup',
    'Airport Drop',
    'Local Rental',
    'Outstation Trip',
    'Corporate Booking',
    'Wedding Car Rental',
    'Monthly Rental',
    '24×7 Service',
    'Railway Station Pickup',
    'Hotel Pickup',
    'Business Travel'
  ]

  return (
    <footer className="bg-secondary border-t border-white/10 pt-16 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Column 1: Company details (Span 4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={(e) => scrollToSection(e, 'hero')}>
              <Car className="w-9 h-9 text-accent" />
              <h3 className="text-xl font-bold font-outfit gradient-text tracking-wide">KRISHNA CAR SERVICE</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Providing premium chauffeur-driven luxury travel experiences in Kolkata. Safest, cleanest, and most reliable ride guarantees for all outstation tours, airport drops, wedding, and corporate needs.
            </p>
            <div className="pt-2">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white text-xs font-bold py-2.5 px-5 rounded-full shadow-lg shadow-green-500/10 transition-colors duration-300"
              >
                <MessageCircle className="w-4.5 h-4.5" />
                <span>WhatsApp Desk</span>
              </motion.a>
            </div>
          </div>

          {/* Column 2: Quick links (Span 2) */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={`/#${link.target}`}
                    onClick={(e) => scrollToSection(e, link.target)}
                    className="text-gray-400 hover:text-accent transition-colors duration-300 font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (Span 3) */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Our Services</h4>
            <ul className="grid grid-cols-1 gap-3 text-sm">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => scrollToSection(e, 'services')}
                    className="text-gray-400 hover:text-accent transition-colors duration-300 font-medium"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Google map (Span 3) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Office & Map</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start space-x-3 text-gray-400">
                <Phone className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <a href={`tel:${phoneNumber}`} className="hover:text-white transition-colors">{phoneNumber}</a>
              </li>
              <li className="flex items-start space-x-3 text-gray-400">
                <Mail className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <a href={`mailto:dbchakraborty.81000@gmail.com`} className="hover:text-white transition-colors break-all">
                  dbchakraborty.81000@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed">Garia Station, Nabapally, Kolkata – 700152</span>
              </li>
            </ul>

            {/* Footer mini map */}
            <div className="w-full h-24 rounded-xl overflow-hidden border border-white/10 opacity-70 hover:opacity-100 transition-opacity">
              <iframe
                src="https://maps.google.com/maps?q=Garia%20Station%20Nabapally%20Kolkata%20700152&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="KRISHNA CAR SERVICE Footer Location Map"
              />
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-medium">
          <p>© {new Date().getFullYear()} KRISHNA CAR SERVICE. All rights reserved.</p>
          <div className="flex space-x-6">
            <span>Premium Luxury Car Rental Kolkata</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

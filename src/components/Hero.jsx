import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Phone, MessageCircle } from 'lucide-react'
import innova from '../assets/innova.jpeg'
import highwayBg from '../assets/indian_highway_bg.jpg'

const Hero = () => {
  const whatsappNumber = '918210620168'
  const phoneNumber = '+918210620168'

  const handleBookNowClick = (e) => {
    e.preventDefault()
    const element = document.getElementById('contact')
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

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: `url(${highwayBg})` }}
        />
        {/* Dark radial and linear overlays for high readability & luxury aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/50" />
        <div className="absolute inset-0 bg-primary/25 backdrop-blur-[2px]" />
      </div>

      {/* Floating Light Accents */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Area */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 text-left space-y-6"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-accent/15 border border-accent/30 text-accent px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              <span>Kolkata's Finest Chauffeur Service</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-outfit text-white leading-[1.1]"
            >
              Premium Car Rental <br />
              <span className="gradient-text">Service in Kolkata</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-gray-300 max-w-2xl font-light"
            >
              Comfortable, Safe & Affordable Travel with Professional Drivers.
            </motion.p>

            {/* Buttons Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <a
                href="#contact"
                onClick={handleBookNowClick}
                className="btn-primary flex items-center justify-center space-x-2 text-base px-8 py-3.5 font-bold shadow-xl shadow-accent/20 hover:shadow-accent/40"
              >
                <span>Book Now</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href={`tel:${phoneNumber}`}
                className="btn-secondary flex items-center justify-center space-x-2 text-base px-8 py-3.5 font-bold"
              >
                <Phone className="w-5 h-5" />
                <span>Call Now</span>
              </a>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-3.5 rounded-full shadow-lg shadow-green-500/20 hover:shadow-green-500/40 transition-all duration-300 text-base"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Now</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Majestic Floating Car Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="lg:col-span-5 relative"
          >
            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-full max-w-md mx-auto aspect-[4/3] flex items-center justify-center p-2"
            >
              {/* Blur Shadow glow background for depth */}
              <div className="absolute w-[80%] h-[50%] bottom-8 bg-accent/20 blur-3xl rounded-full pointer-events-none" />
              
              {/* Contain layout for complete vehicle visibility */}
              <img
                src={innova}
                alt="Toyota Innova Crysta"
                className="w-full h-full object-contain relative z-10 pointer-events-none select-none filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Slide Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 hidden md:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 bg-white/5 border border-white/20 rounded-full flex justify-center pt-2"
        >
          <div className="w-1.5 h-2 bg-accent rounded-full animate-bounce" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero

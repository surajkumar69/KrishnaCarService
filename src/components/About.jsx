import React from 'react'
import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { Users, Car, MapPin, Award, CheckCircle2, ShieldCheck, HeartHandshake } from 'lucide-react'
import innova from '../assets/innova.jpeg'

const About = () => {
  const stats = [
    { icon: Users, value: 5000, suffix: '+', label: 'Happy Customers' },
    { icon: Car, value: 10000, suffix: '+', label: 'Trips Completed' },
    { icon: MapPin, value: 15, suffix: '+', label: 'Cities Covered' },
    { icon: Award, value: 10, suffix: '+', label: 'Years of Experience' },
  ]

  const highlights = [
    {
      title: 'Professional & Verified Drivers',
      desc: 'All our chauffeurs are background-verified, highly trained, and extremely familiar with routes in Kolkata and outstations.',
      icon: ShieldCheck
    },
    {
      title: 'Safe & Comfortable Journey',
      desc: 'Our vehicle is regularly serviced, sanitized, and equipped with GPS tracking to guarantee a secure, hassle-free ride.',
      icon: CheckCircle2
    },
    {
      title: 'Trusted Car Rental Service',
      desc: 'Over 10 years of trusted operations, providing punctual airport transfers, weddings, corporate events, and weekend tours.',
      icon: HeartHandshake
    }
  ]

  return (
    <section id="about" className="py-24 bg-primary relative overflow-hidden">
      {/* Background Decorative Gradient Lights */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title gradient-text">About Us</h2>
          <p className="section-subtitle">Luxury Car Rental Service in Kolkata</p>
        </motion.div>

        {/* Company Story and Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-white font-outfit leading-tight">
              Premium Travels, Professional Drivers, and Absolute Peace of Mind
            </h3>
            <p className="text-gray-300 leading-relaxed text-lg">
              Welcome to <span className="text-accent font-semibold">KRISHNA CAR SERVICE</span>, Kolkata's premier boutique car rental service. We specialize in providing high-end travel experiences for local journeys, outstation tours, airport pickups/drops, corporate trips, and wedding events.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Founded on the pillars of punctuality, safety, and comfort, we ensure that every ride with us feels like a VIP journey. Our single-focus premium service matches you with a meticulously maintained vehicle driven by a professional chauffeur who understands the road conditions, traffic dynamics, and passenger requirements perfectly.
            </p>

            <div className="space-y-4 pt-4">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-accent/20">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg">{item.title}</h4>
                    <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Premium Framed Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative group p-3 glass-card bg-white/5 border-white/10 rounded-[32px] overflow-hidden shadow-2xl">
              {/* Outer Golden Glow Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-yellow-500/20 opacity-30 group-hover:opacity-60 transition-opacity duration-300 rounded-[32px]" />
              
              <div className="relative rounded-[24px] overflow-hidden bg-black aspect-[4/3] flex items-center justify-center p-2">
                <img
                  src={innova}
                  alt="Krishna Car Service Innova"
                  className="w-full h-full object-contain rounded-[20px]"
                />
              </div>
            </div>
            {/* Absolute Decorative elements */}
            <div className="absolute -bottom-6 -left-6 bg-accent text-primary px-6 py-4 rounded-2xl font-bold font-outfit shadow-xl z-20 hidden sm:block">
              <span className="text-3xl block">10+</span>
              <span className="text-sm font-medium text-primary/80">Years Travel Experience</span>
            </div>
          </motion.div>
        </div>

        {/* Animated Counters Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-white/10">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="glass-card text-center relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <stat.icon className="w-10 h-10 text-accent mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <div className="text-3xl md:text-5xl font-bold font-outfit gradient-text mb-2">
                <CountUp end={stat.value} duration={3} suffix={stat.suffix} enableScrollSpy scrollSpyOnce />
              </div>
              <p className="text-gray-300 font-medium text-sm md:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About

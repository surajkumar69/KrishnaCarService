import React from 'react'
import { motion } from 'framer-motion'
import { 
  Award, 
  Compass, 
  Sparkles, 
  IndianRupee, 
  Clock, 
  Shield, 
  Headphones, 
  UserCheck, 
  ThumbsUp, 
  CalendarCheck 
} from 'lucide-react'

const WhyChooseUs = () => {
  const features = [
    {
      icon: Award,
      title: 'Experienced Drivers',
      desc: 'Our chauffeurs possess years of professional route experience, ensuring a smooth, safe ride.'
    },
    {
      icon: Compass,
      title: 'GPS Enabled Vehicles',
      desc: 'All travel routes are tracked in real-time for security and accurate pickup calculations.'
    },
    {
      icon: Sparkles,
      title: 'Clean & Sanitized Cars',
      desc: 'We enforce thorough vacuuming, interior cleaning, and sanitization before and after every trip.'
    },
    {
      icon: IndianRupee,
      title: 'Affordable Pricing',
      desc: 'Highly competitive and transparent flat package deals with absolutely no hidden charges.'
    },
    {
      icon: Clock,
      title: 'On-Time Pickup',
      desc: 'Punctuality is our guarantee. Chauffeurs arrive early so you never miss a schedule.'
    },
    {
      icon: Shield,
      title: 'Safe Journey',
      desc: 'Your safety is our utmost priority. Safe driving behaviors, safety gear, and support.'
    },
    {
      icon: Headphones,
      title: '24×7 Customer Support',
      desc: 'Our call and WhatsApp help desks are online round-the-clock for instant assistance.'
    },
    {
      icon: UserCheck,
      title: 'Verified Drivers',
      desc: 'Complete background validation and police-verification checks on all chauffeurs.'
    },
    {
      icon: ThumbsUp,
      title: 'Trusted Service',
      desc: '100% customer satisfaction history serving corporate clients and families in Kolkata.'
    },
    {
      icon: CalendarCheck,
      title: 'Easy Booking',
      desc: 'Instant booking reservations via a simple web form, phone call, or WhatsApp message.'
    }
  ]

  return (
    <section id="why-choose-us" className="py-24 bg-secondary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="section-title gradient-text">Why Choose Us</h2>
          <p className="section-subtitle">Experience Luxury Comfort and Unmatched Reliability</p>
        </motion.div>

        {/* Features list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="glass-card text-center border border-white/10 hover:border-accent/30 relative flex flex-col justify-between"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
              
              <div>
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="w-14 h-14 bg-gradient-to-br from-accent/15 to-yellow-500/10 border border-accent/25 rounded-2xl flex items-center justify-center mx-auto mb-6 text-accent"
                >
                  <feature.icon className="w-6 h-6" />
                </motion.div>
                
                <h3 className="text-lg font-bold font-outfit text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs

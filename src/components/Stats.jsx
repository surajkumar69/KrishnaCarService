import React from 'react'
import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { Users, Building, Car, HeadphonesIcon } from 'lucide-react'

const Stats = () => {
  const stats = [
    { icon: Users, value: 5000, suffix: '+', label: 'Happy Customers' },
    { icon: Building, value: 250, suffix: '+', label: 'Corporate Clients' },
    { icon: Car, value: 100, suffix: '+', label: 'Luxury Cars' },
    { icon: HeadphonesIcon, value: '24', suffix: '×7', label: 'Support' },
  ]

  return (
    <section className="py-20 bg-secondary relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-accent/5" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card text-center"
            >
              <stat.icon className="w-12 h-12 text-accent mx-auto mb-4" />
              <div className="text-4xl md:text-5xl font-bold font-outfit gradient-text mb-2">
                <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
              </div>
              <p className="text-gray-300 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Stats

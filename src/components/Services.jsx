import React from 'react'
import { motion } from 'framer-motion'
import { 
  PlaneTakeoff, 
  Plane, 
  MapPin, 
  Compass, 
  Building, 
  Heart, 
  Calendar, 
  Clock, 
  Train, 
  Hotel, 
  Briefcase 
} from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: PlaneTakeoff,
      title: 'Airport Pickup',
      desc: 'Seamless flight-tracked pickup at Netaji Subhash Chandra Bose International Airport (CCU). Your chauffeur will be waiting with a nameplate.'
    },
    {
      icon: Plane,
      title: 'Airport Drop',
      desc: 'Punctual and reliable airport drop services from anywhere in Kolkata, ensuring you reach well before your flight departure.'
    },
    {
      icon: MapPin,
      title: 'Local Rental',
      desc: 'Hourly package rentals for business errands, shopping trips, family visits, or city sightseeing within Kolkata metropolitan area.'
    },
    {
      icon: Compass,
      title: 'Outstation Trip',
      desc: 'Travel comfortable to outstation destinations like Digha, Mandarmani, Sundarbans, Darjeeling, Siliguri, or nearby states.'
    },
    {
      icon: Building,
      title: 'Corporate Booking',
      desc: 'Premium travel desk solutions for corporate clients, business executives, employee commutes, and corporate event transfers.'
    },
    {
      icon: Heart,
      title: 'Wedding Car Rental',
      desc: 'Gilded bridal luxury car rentals. Meticulously decorated premium Innova Crysta for wedding ceremonies and VIP guest logistics.'
    },
    {
      icon: Calendar,
      title: 'Monthly Rental',
      desc: 'Highly customized long-term rental plans with a professional chauffeur, suitable for corporations and executive residents.'
    },
    {
      icon: Clock,
      title: '24×7 Service',
      desc: 'Round-the-clock availability for emergency bookings, late-night pickups, and early-morning drives.'
    },
    {
      icon: Train,
      title: 'Railway Station Pickup',
      desc: 'Prompt pickup services from Howrah (HWH), Sealdah (SDAH), Kolkata (KOAA), and Shalimar (SHM) railway stations.'
    },
    {
      icon: Hotel,
      title: 'Hotel Pickup',
      desc: 'Comfortable transfers directly from your hotel lobby. Seamless transitions for tourists and visiting business delegates.'
    },
    {
      icon: Briefcase,
      title: 'Business Travel',
      desc: 'Sleek executive travel designed for absolute comfort, enabling you to work on the go with a peaceful and silent cabin.'
    }
  ]

  return (
    <section id="services" className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative Blur Background Lights */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="section-title gradient-text">Our Services</h2>
          <p className="section-subtitle">Comprehensive Premium Travel Solutions in Kolkata</p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="glass-card group cursor-pointer border border-white/10 hover:border-accent/30 relative flex flex-col justify-between"
            >
              {/* Glow light reflection effect inside cards */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />

              <div>
                {/* Premium Icon Container */}
                <div className="w-14 h-14 bg-white/5 group-hover:bg-accent/25 border border-white/5 group-hover:border-accent/20 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 text-gray-400 group-hover:text-accent">
                  <service.icon className="w-7 h-7" />
                </div>

                <h3 className="text-xl font-bold font-outfit text-white mb-3 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services

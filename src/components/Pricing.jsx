import React from 'react'
import { motion } from 'framer-motion'
import { Check, Phone, MessageCircle, HelpCircle, Star, Sparkles, Shield, Compass } from 'lucide-react'

const Pricing = () => {
  const pricingCards = [
    {
      title: 'Contact for Best Price',
      subtitle: 'Tailored pricing for direct bookings',
      icon: Star,
      accent: true,
      features: [
        'No hidden administrative charges',
        'Fuel and Professional Driver charges included',
        'Flexible hours & kilometer custom limits',
        'Special customized routes matching your schedule'
      ],
      actionText: 'WhatsApp for Rates',
      actionType: 'whatsapp'
    },
    {
      title: 'Custom Rental Packages',
      subtitle: 'Ideal for local & outstation itineraries',
      icon: Compass,
      accent: false,
      features: [
        'Outstation multi-day tours',
        'Kolkata city local hourly packages',
        'Dedicated corporate event routing plans',
        'Wedding ceremony luxury decoration options'
      ],
      actionText: 'Request Custom Quote',
      actionType: 'whatsapp'
    },
    {
      title: 'Best Deals Available',
      subtitle: 'Corporate and regular passenger rewards',
      icon: Shield,
      accent: false,
      features: [
        'Special corporate billing advantages',
        'Discounts on long-term monthly rentals',
        'Airport transfer round-trip deals',
        'Complimentary cabin sanitization check'
      ],
      actionText: 'Check Available Deals',
      actionType: 'whatsapp'
    },
    {
      title: 'Call for Today’s Offer',
      subtitle: 'Instant discount rates for today’s trip',
      icon: Sparkles,
      accent: true,
      features: [
        'Last-minute airport pickup/drop offers',
        'Same-day booking priority response',
        'Special weekend getaway packages',
        'Direct phone consultation with customer support'
      ],
      actionText: 'Call Today’s Representative',
      actionType: 'phone'
    }
  ]

  const whatsappNumber = '918210620168'
  const phoneNumber = '+918210620168'

  return (
    <section id="pricing" className="py-24 bg-secondary relative overflow-hidden">
      {/* Background Decorative Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/5 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="section-title gradient-text">Pricing & Packages</h2>
          <p className="section-subtitle">Premium Comfort Travel, Tailored To Your Needs</p>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricingCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={`glass-card flex flex-col justify-between relative group ${
                card.accent ? 'border-accent/35 shadow-accent/5' : 'border-white/10'
              }`}
            >
              {/* Highlight badge for premium items */}
              {card.accent && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-accent text-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                  Popular Choice
                </div>
              )}

              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    card.accent ? 'bg-accent/20 text-accent' : 'bg-white/5 text-gray-400'
                  }`}>
                    <card.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white font-outfit leading-tight">
                      {card.title}
                    </h3>
                  </div>
                </div>

                <p className="text-gray-400 text-xs mb-6">
                  {card.subtitle}
                </p>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {card.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-white/5">
                {card.actionType === 'whatsapp' ? (
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello, I would like to inquire about the package: "${card.title}" for my car booking request.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-accent hover:bg-yellow-500 text-primary font-bold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 text-sm transition-all duration-300 shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{card.actionText}</span>
                  </motion.a>
                ) : (
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    href={`tel:${phoneNumber}`}
                    className="w-full border border-accent/40 hover:bg-accent hover:text-primary text-accent font-bold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 text-sm transition-all duration-300"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{card.actionText}</span>
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pricing Policy Disclaimer Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.4 }}
          className="mt-16 glass-card border-white/10 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center flex-shrink-0 text-accent">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold font-outfit text-lg mb-1">Have any special requirements?</h4>
              <p className="text-gray-400 text-sm max-w-xl">
                Tolls, parking, state entrance taxes (for outstation trips), and driver allowances are customized based on your selected route and itinerary. Contact us for completely transparent, custom quotes.
              </p>
            </div>
          </div>
          <div className="flex-shrink-0">
            <a
              href={`tel:${phoneNumber}`}
              className="btn-primary block text-center font-bold px-6 py-3"
            >
              Call +91 8210620168
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Pricing

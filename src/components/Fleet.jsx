import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, Fuel, Settings, Wind, Check, UserCheck, Calendar, MessageCircle, X } from 'lucide-react'
import innova from '../assets/innova.jpeg'

const Fleet = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Scalable list of vehicles. Currently containing only the single premium Innova Crysta.
  // Adding more vehicle objects in the future will automatically render them without breaking the layout.
  const vehicles = [
    {
      id: 1,
      name: 'Toyota Innova Crysta',
      category: 'Premium MPV',
      image: innova,
      ac: true,
      fuel: 'Diesel',
      transmission: 'Automatic / Manual',
      seating: 8,
      driver: 'Professional Driver Included',
      services: [
        'Airport Transfer',
        'Local Rental',
        'Outstation Trip',
        'Wedding Booking',
        'Corporate Rental',
        'Monthly Rental'
      ],
      detailedFeatures: [
        'Dual Zone AC with Auto Climate Control',
        'Professional GPS Navigation System',
        'Generous Boot Space for 4-5 Large Bags',
        'Push Back Premium Leather Seats',
        'First Aid Kit & Fire Extinguisher equipped',
        'Sanitized Cabin & Ambient Lighting'
      ]
    }
  ]

  const whatsappNumber = '918210620168'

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
    <section id="fleet" className="py-24 bg-primary relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="section-title gradient-text">Our Fleet</h2>
          <p className="section-subtitle">Comfortable, Clean & Premium Vehicles</p>
        </motion.div>

        {/* Scalable vehicle renderer */}
        <div className="space-y-16">
          {vehicles.map((vehicle) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="glass-card overflow-hidden border border-white/10 rounded-[32px] p-6 md:p-10 flex flex-col-reverse lg:flex-row gap-8 lg:gap-12 relative group"
            >
              {/* Outer hover border glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[32px] pointer-events-none" />

              {/* Details Column (Left side) */}
              <div className="w-full lg:w-1/2 flex flex-col justify-between">
                <div>
                  <div className="inline-block bg-accent/15 border border-accent/20 text-accent text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                    {vehicle.category}
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-bold font-outfit text-white mb-2">
                    {vehicle.name}
                  </h3>
                  
                  {/* Non-KM Price tag */}
                  <div className="text-xl font-semibold text-accent mb-6 flex items-center">
                    <span>Contact for Best Price</span>
                  </div>

                  {/* Core specifications grid */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center space-x-3 bg-white/5 border border-white/5 p-3.5 rounded-xl">
                      <Users className="w-5 h-5 text-accent flex-shrink-0" />
                      <div>
                        <span className="text-xs text-gray-400 block">Seating Capacity</span>
                        <span className="text-sm font-semibold text-white">{vehicle.seating} Seats</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 bg-white/5 border border-white/5 p-3.5 rounded-xl">
                      <Settings className="w-5 h-5 text-accent flex-shrink-0" />
                      <div>
                        <span className="text-xs text-gray-400 block">Transmission</span>
                        <span className="text-sm font-semibold text-white">{vehicle.transmission}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 bg-white/5 border border-white/5 p-3.5 rounded-xl">
                      <Fuel className="w-5 h-5 text-accent flex-shrink-0" />
                      <div>
                        <span className="text-xs text-gray-400 block">Fuel Type</span>
                        <span className="text-sm font-semibold text-white">{vehicle.fuel}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 bg-white/5 border border-white/5 p-3.5 rounded-xl">
                      <Wind className="w-5 h-5 text-accent flex-shrink-0" />
                      <div>
                        <span className="text-xs text-gray-400 block">Air Conditioning</span>
                        <span className="text-sm font-semibold text-white">{vehicle.ac ? 'Dual Zone AC' : 'AC'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Highlighted Driver Support */}
                  <div className="flex items-center space-x-2 text-green-400 mb-8 font-medium">
                    <UserCheck className="w-5 h-5" />
                    <span>{vehicle.driver}</span>
                  </div>

                  {/* Supported Services checklist */}
                  <div className="mb-8">
                    <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4">
                      Available Rental Services
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {vehicle.services.map((service, idx) => (
                        <div key={idx} className="flex items-center space-x-2.5 text-gray-300">
                          <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                            <Check className="w-3.5 h-3.5 text-accent" />
                          </div>
                          <span className="text-sm">{service}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Primary Card Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/10">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex-1 btn-secondary text-sm font-bold py-3 text-center"
                  >
                    View Details
                  </button>
                  <a
                    href="#contact"
                    onClick={handleBookNowClick}
                    className="flex-1 btn-primary text-sm font-bold py-3 text-center shadow-lg shadow-accent/15"
                  >
                    Book Now
                  </a>
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-full flex items-center justify-center space-x-1.5 transition-all duration-300 text-sm shadow-lg shadow-green-500/10"
                  >
                    <MessageCircle className="w-4.5 h-4.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Vehicle Image Column (Right side, styled to contain the complete car clearly) */}
              <div className="w-full lg:w-1/2 flex items-center justify-center bg-black/20 border border-white/5 rounded-2xl overflow-hidden p-4 md:p-6 aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] xl:aspect-[16/10] min-h-[240px] sm:min-h-[320px] lg:min-h-[380px]">
                <div className="w-full h-full relative flex items-center justify-center p-3 sm:p-5 md:p-6">
                  {/* Decorative glowing back light */}
                  <div className="absolute w-[80%] h-[50%] bg-accent/10 blur-3xl rounded-full pointer-events-none" />
                  
                  {/* STRICT non-crop contained image display */}
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-contain relative z-10 pointer-events-none select-none filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]"
                  />
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>

      {/* Scalable vehicle details modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-white/10 rounded-[32px] p-0"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header & Image (Contained display) */}
              <div className="relative bg-black/40 p-6 flex items-center justify-center border-b border-white/10 aspect-[16/9] max-h-[320px]">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-0" />
                <img 
                  src={vehicles[0].image} 
                  alt={vehicles[0].name} 
                  className="w-full h-full object-contain relative z-10 max-h-[270px] p-2 sm:p-4" 
                />
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-4 right-4 bg-primary/80 border border-white/10 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300 z-20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <div>
                    <h3 className="text-3xl font-bold font-outfit text-white">{vehicles[0].name}</h3>
                    <p className="text-accent text-sm font-semibold uppercase tracking-wider mt-1">{vehicles[0].category}</p>
                  </div>
                  <div className="bg-accent/15 border border-accent/20 px-4 py-2 rounded-xl text-accent font-bold text-sm">
                    Contact for Rates
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed mb-6">
                  Experience a premium, stress-free travel solution in Kolkata and all across Bengal. Ideal for luxury business meetings, VIP travel, outstation road trips, and beautiful wedding occasions. Includes comfortable seating, active AC vents, and a polite, expert chauffeur.
                </p>

                {/* Features & Key Specs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-3">Vehicle Details</h4>
                    <ul className="space-y-2.5">
                      <li className="flex items-center space-x-2.5 text-gray-300 text-sm">
                        <Users className="w-4 h-4 text-accent" />
                        <span>Seating capacity: {vehicles[0].seating} (Comfort seats)</span>
                      </li>
                      <li className="flex items-center space-x-2.5 text-gray-300 text-sm">
                        <Fuel className="w-4 h-4 text-accent" />
                        <span>Fuel Type: {vehicles[0].fuel} (High Fuel-Efficiency)</span>
                      </li>
                      <li className="flex items-center space-x-2.5 text-gray-300 text-sm">
                        <Settings className="w-4 h-4 text-accent" />
                        <span>Transmission: {vehicles[0].transmission}</span>
                      </li>
                      <li className="flex items-center space-x-2.5 text-gray-300 text-sm">
                        <Wind className="w-4 h-4 text-accent" />
                        <span>AC System: Fully Functional Cabin Climate Control</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold text-lg mb-3">Premium Comfort Amenities</h4>
                    <ul className="space-y-2.5">
                      {vehicles[0].detailedFeatures.map((feat, idx) => (
                        <li key={idx} className="flex items-center space-x-2.5 text-gray-300 text-sm">
                          <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Close & Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 border-t border-white/10 pt-6">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      setIsModalOpen(false)
                      handleBookNowClick(e)
                    }}
                    className="flex-1 btn-primary text-center font-bold py-3.5"
                  >
                    Proceed with Booking
                  </a>
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3.5 rounded-full flex items-center justify-center space-x-1.5 transition-all duration-300 shadow-lg"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>WhatsApp Booking</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Fleet

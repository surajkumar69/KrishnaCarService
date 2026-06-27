import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Phone as PhoneIcon, MapPin, Calendar, Clock, Car, MessageSquare, Send } from 'lucide-react'

const BookingForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    pickupLocation: '',
    dropLocation: '',
    pickupDate: '',
    pickupTime: '',
    rentalType: '',
    message: '',
  })

  const [errors, setErrors] = useState({})

  const rentalTypes = [
    'Airport Pickup',
    'Airport Drop',
    'Local Rental',
    'Outstation Trip',
    'Wedding Booking',
    'Corporate Rental',
    'Monthly Rental'
  ]

  const validateForm = () => {
    const newErrors = {}

    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required'
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone Number is required'
    } else if (!/^[0-9]{10}$/.test(formData.phoneNumber.replace(/\s/g, ''))) {
      newErrors.phoneNumber = 'Please enter a valid 10-digit mobile number'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.pickupLocation.trim()) newErrors.pickupLocation = 'Pickup Location is required'
    if (!formData.dropLocation.trim()) newErrors.dropLocation = 'Drop Location is required'
    if (!formData.pickupDate) newErrors.pickupDate = 'Pickup Date is required'
    if (!formData.pickupTime) newErrors.pickupTime = 'Pickup Time is required'
    if (!formData.rentalType) newErrors.rentalType = 'Rental Type is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (validateForm()) {
      // Build the exact WhatsApp message template requested in the prompt
      const whatsappMessage = `🚗 New Booking Request

Name: ${formData.fullName}
Phone: ${formData.phoneNumber}
Email: ${formData.email}
Pickup Location: ${formData.pickupLocation}
Drop Location: ${formData.dropLocation}
Pickup Date: ${formData.pickupDate}
Pickup Time: ${formData.pickupTime}
Rental Type: ${formData.rentalType}
Vehicle Selected: Toyota Innova Crysta
Message: ${formData.message || 'N/A'}

Please contact the customer regarding this booking.`

      const targetNumber = '918210620168'
      const encodedText = encodeURIComponent(whatsappMessage)
      const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodedText}`
      
      window.open(whatsappUrl, '_blank')
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    
    // Clear validation error when user begins editing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: '',
      })
    }
  }

  return (
    <section id="booking" className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative gradient glowing lights */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title gradient-text">Book Your Ride</h2>
          <p className="section-subtitle">Send your request directly to our booking desk via WhatsApp</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          onSubmit={handleSubmit}
          className="glass-card p-6 md:p-10 border border-white/10 rounded-[32px] shadow-2xl relative"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Full Name */}
            <div>
              <label className="block text-sm font-bold text-gray-300 mb-2 flex items-center space-x-2">
                <User className="w-4 h-4 text-accent" />
                <span>Full Name</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className={`w-full bg-white/5 border ${
                  errors.fullName ? 'border-red-500' : 'border-white/10'
                } rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors`}
                placeholder="Enter your full name"
              />
              {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-bold text-gray-300 mb-2 flex items-center space-x-2">
                <PhoneIcon className="w-4 h-4 text-accent" />
                <span>Phone Number</span>
              </label>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                className={`w-full bg-white/5 border ${
                  errors.phoneNumber ? 'border-red-500' : 'border-white/10'
                } rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors`}
                placeholder="Enter 10-digit mobile number"
              />
              {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-gray-300 mb-2 flex items-center space-x-2">
                <Mail className="w-4 h-4 text-accent" />
                <span>Email Address</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full bg-white/5 border ${
                  errors.email ? 'border-red-500' : 'border-white/10'
                } rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors`}
                placeholder="Enter your email address"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Rental Type (Dropdown) */}
            <div>
              <label className="block text-sm font-bold text-gray-300 mb-2 flex items-center space-x-2">
                <Car className="w-4 h-4 text-accent" />
                <span>Rental Type</span>
              </label>
              <select
                name="rentalType"
                value={formData.rentalType}
                onChange={handleChange}
                className={`w-full bg-white/5 border ${
                  errors.rentalType ? 'border-red-500' : 'border-white/10'
                } rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors`}
              >
                <option value="" className="bg-secondary text-gray-500">Select rental service type</option>
                {rentalTypes.map((type) => (
                  <option key={type} value={type} className="bg-secondary text-white">
                    {type}
                  </option>
                ))}
              </select>
              {errors.rentalType && <p className="text-red-500 text-xs mt-1">{errors.rentalType}</p>}
            </div>

            {/* Pickup Location */}
            <div>
              <label className="block text-sm font-bold text-gray-300 mb-2 flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-accent" />
                <span>Pickup Location</span>
              </label>
              <input
                type="text"
                name="pickupLocation"
                value={formData.pickupLocation}
                onChange={handleChange}
                className={`w-full bg-white/5 border ${
                  errors.pickupLocation ? 'border-red-500' : 'border-white/10'
                } rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors`}
                placeholder="Enter address, hotel, or airport terminal"
              />
              {errors.pickupLocation && <p className="text-red-500 text-xs mt-1">{errors.pickupLocation}</p>}
            </div>

            {/* Drop Location */}
            <div>
              <label className="block text-sm font-bold text-gray-300 mb-2 flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-accent" />
                <span>Drop Location</span>
              </label>
              <input
                type="text"
                name="dropLocation"
                value={formData.dropLocation}
                onChange={handleChange}
                className={`w-full bg-white/5 border ${
                  errors.dropLocation ? 'border-red-500' : 'border-white/10'
                } rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors`}
                placeholder="Enter destination details"
              />
              {errors.dropLocation && <p className="text-red-500 text-xs mt-1">{errors.dropLocation}</p>}
            </div>

            {/* Pickup Date */}
            <div>
              <label className="block text-sm font-bold text-gray-300 mb-2 flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-accent" />
                <span>Pickup Date</span>
              </label>
              <input
                type="date"
                name="pickupDate"
                value={formData.pickupDate}
                onChange={handleChange}
                className={`w-full bg-white/5 border ${
                  errors.pickupDate ? 'border-red-500' : 'border-white/10'
                } rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors`}
              />
              {errors.pickupDate && <p className="text-red-500 text-xs mt-1">{errors.pickupDate}</p>}
            </div>

            {/* Pickup Time */}
            <div>
              <label className="block text-sm font-bold text-gray-300 mb-2 flex items-center space-x-2">
                <Clock className="w-4 h-4 text-accent" />
                <span>Pickup Time</span>
              </label>
              <input
                type="time"
                name="pickupTime"
                value={formData.pickupTime}
                onChange={handleChange}
                className={`w-full bg-white/5 border ${
                  errors.pickupTime ? 'border-red-500' : 'border-white/10'
                } rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors`}
              />
              {errors.pickupTime && <p className="text-red-500 text-xs mt-1">{errors.pickupTime}</p>}
            </div>

            {/* Message */}
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-300 mb-2 flex items-center space-x-2">
                <MessageSquare className="w-4 h-4 text-accent" />
                <span>Special Instructions (Optional)</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="Share any special routing, halts, luggage capacity requirements, etc."
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full btn-primary flex items-center justify-center space-x-2 mt-8 text-lg py-4 shadow-xl shadow-accent/15"
          >
            <Send className="w-5 h-5" />
            <span>Send Booking Request on WhatsApp</span>
          </motion.button>
        </motion.form>
      </div>
    </section>
  )
}

export default BookingForm

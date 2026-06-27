import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation, Send, User, MessageSquare } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })
  
  const [errors, setErrors] = useState({})

  const contactInfo = {
    phone: '+91 8210620168',
    whatsapp: '+91 8210620168',
    email: 'dbchakraborty.81000@gmail.com',
    address: 'Garia Station, Nabapally, Kolkata – 700152',
    businessHours: '24×7 Available',
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Valid 10-digit number required'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Valid email required'
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      const waMessage = `📩 New General Inquiry

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Message: ${formData.message}

Please contact the client regarding this inquiry.`

      const targetNumber = '918210620168'
      const encodedText = encodeURIComponent(waMessage)
      const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodedText}`
      window.open(whatsappUrl, '_blank')
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: '',
      })
    }
  }

  return (
    <section id="contact" className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative gradient glowing lights */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="section-title gradient-text">Contact Us</h2>
          <p className="section-subtitle">Reach out for bookings and general inquiries</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Column 1: Contact details (Span 4) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 flex flex-col justify-between space-y-6"
          >
            {/* Phone block */}
            <div className="glass-card border-white/10 p-6 flex items-start space-x-4">
              <div className="w-12 h-12 bg-accent/15 border border-accent/25 text-accent rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Phone Call</h4>
                <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="text-white font-bold hover:text-accent transition-colors">
                  {contactInfo.phone}
                </a>
              </div>
            </div>

            {/* WhatsApp block */}
            <div className="glass-card border-white/10 p-6 flex items-start space-x-4">
              <div className="w-12 h-12 bg-green-500/15 border border-green-500/25 text-green-400 rounded-xl flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">WhatsApp Chat</h4>
                <a
                  href={`https://wa.me/${contactInfo.whatsapp.replace(/\+/g, '').replace(/\s/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-bold hover:text-accent transition-colors"
                >
                  {contactInfo.whatsapp}
                </a>
              </div>
            </div>

            {/* Email block */}
            <div className="glass-card border-white/10 p-6 flex items-start space-x-4">
              <div className="w-12 h-12 bg-accent/15 border border-accent/25 text-accent rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Email Desk</h4>
                <a href={`mailto:${contactInfo.email}`} className="text-white font-bold hover:text-accent transition-colors break-all">
                  {contactInfo.email}
                </a>
              </div>
            </div>

            {/* Address block */}
            <div className="glass-card border-white/10 p-6 flex items-start space-x-4">
              <div className="w-12 h-12 bg-accent/15 border border-accent/25 text-accent rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Address Details</h4>
                <p className="text-white font-bold text-sm leading-relaxed">{contactInfo.address}</p>
                <a
                  href={`https://maps.google.com/maps?q=${encodeURIComponent(contactInfo.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-accent text-xs font-bold mt-2 hover:underline"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>View Google Map</span>
                </a>
              </div>
            </div>

            {/* Business Hours block */}
            <div className="glass-card border-white/10 p-6 flex items-start space-x-4">
              <div className="w-12 h-12 bg-accent/15 border border-accent/25 text-accent rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Business Hours</h4>
                <span className="text-green-400 font-bold">{contactInfo.businessHours}</span>
              </div>
            </div>
          </motion.div>

          {/* Column 2: Inquiry Form (Span 4) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="lg:col-span-4"
          >
            <form onSubmit={handleSubmit} className="glass-card border-white/10 p-6 h-full flex flex-col justify-between rounded-[24px]">
              <div className="space-y-4">
                <h3 className="text-xl font-bold font-outfit text-white mb-4">Send a Message</h3>
                
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1 flex items-center space-x-1.5">
                    <User className="w-3.5 h-3.5 text-accent" />
                    <span>Your Name</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-accent text-sm"
                    placeholder="Enter your name"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-0.5">{errors.name}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1 flex items-center space-x-1.5">
                    <Phone className="w-3.5 h-3.5 text-accent" />
                    <span>Your Phone</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-accent text-sm"
                    placeholder="Enter 10-digit phone"
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-0.5">{errors.phone}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1 flex items-center space-x-1.5">
                    <Mail className="w-3.5 h-3.5 text-accent" />
                    <span>Your Email</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-accent text-sm"
                    placeholder="Enter your email"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-0.5">{errors.email}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1 flex items-center space-x-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-accent" />
                    <span>Your Message</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="3"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-accent text-sm resize-none"
                    placeholder="Type your message..."
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-0.5">{errors.message}</p>}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full btn-primary flex items-center justify-center space-x-2 text-sm py-3 mt-6 shadow-lg shadow-accent/15 font-bold"
              >
                <Send className="w-4 h-4" />
                <span>Submit to WhatsApp</span>
              </motion.button>
            </form>
          </motion.div>

          {/* Column 3: Google Map Frame (Span 4) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4"
          >
            <div className="glass-card border-white/10 p-3 h-full min-h-[350px] rounded-[24px]">
              <iframe
                src="https://maps.google.com/maps?q=Garia%20Station%20Nabapally%20Kolkata%20700152&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '16px', minHeight: '350px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="KRISHNA CAR SERVICE Garia Station Office Map"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact

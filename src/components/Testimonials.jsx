import React from 'react'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Star, Quote } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rahul Sharma',
      role: 'Business Executive',
      text: 'Excellent service! The Innova was spotless, and the driver was incredibly professional and polite. Will definitely use again for my business trips in Kolkata.',
      rating: 5,
    },
    {
      name: 'Priya Mukherjee',
      role: 'Wedding Planner',
      text: 'Perfect for wedding transportation. The Innova Crysta looked premium and arrived early. Made my client\'s special day even more memorable.',
      rating: 5,
    },
    {
      name: 'Amit Banerjee',
      role: 'Corporate Travel Lead',
      text: 'We use Krishna Car Service for all our VIP corporate guests. Punctual, reliable, and smooth communication. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Sneha Sen',
      role: 'Frequent Traveler',
      text: 'Airport pickup was absolutely seamless. The chauffeur was waiting at the gate with a placard and helped with my heavy luggage. Great experience!',
      rating: 5,
    },
    {
      name: 'Vikramjit Singh',
      role: 'Outstation Tourist',
      text: 'Booked an outstation tour to Mandarmani. The ride was extremely comfortable, and the driver drove very safely on the highway. Highly satisfied!',
      rating: 5,
    }
  ]

  // Generate initials for the luxury avatar badges
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
  }

  return (
    <section id="testimonials" className="py-24 bg-secondary relative overflow-hidden">
      {/* Background lights */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/5 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title gradient-text">Testimonials</h2>
          <p className="section-subtitle">What Our Clients Say About Us</p>
        </motion.div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-16"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index} className="h-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass-card border border-white/10 hover:border-accent/20 p-8 h-full flex flex-col justify-between"
              >
                <div>
                  {/* Quote & Stars */}
                  <div className="flex items-center justify-between mb-6">
                    <Quote className="w-8 h-8 text-accent/30" />
                    <div className="flex items-center space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                      ))}
                    </div>
                  </div>

                  <p className="text-gray-300 mb-8 italic text-sm leading-relaxed">
                    "{testimonial.text}"
                  </p>
                </div>

                {/* Profile Header */}
                <div className="flex items-center space-x-4 border-t border-white/5 pt-5">
                  {/* Premium Gold Initial Badge Avatar */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-yellow-600 text-primary font-bold font-outfit text-base flex items-center justify-center flex-shrink-0 border border-accent shadow-lg shadow-accent/20">
                    {getInitials(testimonial.name)}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm tracking-wide">{testimonial.name}</h4>
                    <p className="text-accent text-xs mt-0.5">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

export default Testimonials

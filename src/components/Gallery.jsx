import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import innova from '../assets/innova.jpeg'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  // Strictly displaying only the uploaded vehicle image, categorizing it for different services.
  // This is highly scalable; when more vehicle photos are uploaded, their paths can simply be added here.
  const galleryImages = [
    { id: 1, src: innova, category: 'Exterior Profile', title: 'Toyota Innova Crysta Front-Side' },
    { id: 2, src: innova, category: 'Airport Travel', title: 'Ready for Airport Pickups' },
    { id: 3, src: innova, category: 'Outstation Travel', title: 'Perfect for Highway Journeys' },
    { id: 4, src: innova, category: 'Wedding Carriage', title: 'Groomed for Marriage Ceremonies' }
  ]

  return (
    <section id="gallery" className="py-24 bg-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title gradient-text">Gallery</h2>
          <p className="section-subtitle">Our Premium Vehicle Portfolio</p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="relative group cursor-pointer overflow-hidden rounded-2xl border border-white/10 hover:border-accent/30 bg-black/40 aspect-[4/3] flex items-center justify-center p-2"
              onClick={() => setSelectedImage(image)}
            >
              {/* CONTAIN setting for complete car profile view */}
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 pointer-events-none"
              />
              
              {/* Overlay elements */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-10 h-10 text-accent" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
                <span className="text-accent text-xs font-semibold uppercase tracking-wider">{image.category}</span>
                <h3 className="text-white font-bold text-sm mt-0.5">{image.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox / Zoom Dialog */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-primary/80 border border-white/10 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300 z-10 shadow-lg"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-w-4xl max-h-[85vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-3 bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center aspect-[16/10] max-h-[70vh]">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <div className="text-center mt-5">
                <span className="text-accent text-xs font-semibold uppercase tracking-wider">{selectedImage.category}</span>
                <h3 className="text-white font-bold text-xl mt-1">{selectedImage.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Gallery

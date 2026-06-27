import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Car } from 'lucide-react'

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 50)

    const timeout = setTimeout(() => {
      onComplete()
    }, 3000)

    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [onComplete])

  return (
    <div className="fixed inset-0 bg-primary z-50 flex flex-col items-center justify-center overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Logo and Text */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center"
      >
        <motion.div
          animate={{
            textShadow: [
              '0 0 20px #FACC15',
              '0 0 40px #FACC15',
              '0 0 20px #FACC15',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mb-6"
        >
          <Car className="w-24 h-24 mx-auto text-accent" />
        </motion.div>
        
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-6xl font-bold font-outfit gradient-text mb-4"
        >
          KRISHNA CAR SERVICE
        </motion.h1>
        
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 text-lg"
        >
          Premium Luxury Car Rental
        </motion.p>
      </motion.div>

      {/* Car Animation */}
      <motion.div
        className="absolute bottom-32 left-0"
        initial={{ x: '-100%' }}
        animate={{ x: '100vw' }}
        transition={{ duration: 2.5, ease: 'easeInOut' }}
      >
        <Car className="w-32 h-32 text-accent" />
      </motion.div>

      {/* Smoke Effect */}
      <div className="absolute bottom-28 left-1/4">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="smoke-effect absolute w-8 h-8 bg-gray-500/30 rounded-full blur-sm"
            style={{
              left: `${i * 20}px`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>

      {/* Light Reflection */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/5 to-transparent light-reflection" />

      {/* Loading Bar */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.1 }}
        className="absolute bottom-20 left-0 h-1 bg-gradient-to-r from-accent to-yellow-500"
      />

      {/* Progress Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-24 text-accent font-semibold"
      >
        {progress}%
      </motion.div>
    </div>
  )
}

export default Loader

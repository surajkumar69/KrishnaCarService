import React, { useEffect, useState } from 'react'

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [dotPosition, setDotPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [particles, setParticles] = useState([])

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
      
      setTimeout(() => {
        setDotPosition({ x: e.clientX, y: e.clientY })
      }, 50)

      // Create particle trail
      if (Math.random() > 0.7) {
        const newParticle = {
          id: Date.now(),
          x: e.clientX,
          y: e.clientY,
        }
        setParticles(prev => [...prev, newParticle])
        
        setTimeout(() => {
          setParticles(prev => prev.filter(p => p.id !== newParticle.id))
        }, 1000)
      }
    }

    const handleMouseOver = (e) => {
      if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || e.target.closest('button') || e.target.closest('a')) {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  return (
    <>
      {/* Main Cursor */}
      <div
        className="custom-cursor"
        style={{
          left: `${position.x - 10}px`,
          top: `${position.y - 10}px`,
          transform: isHovering ? 'scale(2)' : 'scale(1)',
          transition: 'transform 0.2s ease',
        }}
      />

      {/* Cursor Dot */}
      <div
        className="cursor-dot"
        style={{
          left: `${dotPosition.x - 4}px`,
          top: `${dotPosition.y - 4}px`,
        }}
      />

      {/* Particle Trail */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="fixed w-2 h-2 bg-accent rounded-full pointer-events-none"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            opacity: 0.6,
            animation: 'particleFade 1s ease-out forwards',
          }}
        />
      ))}

      <style jsx>{`
        @keyframes particleFade {
          0% {
            opacity: 0.6;
            transform: scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(0);
          }
        }
      `}</style>
    </>
  )
}

export default CustomCursor

"use client"
import { motion } from 'framer-motion'
import { useCursor } from '@/hooks/useCursor'

export function CustomCursor() {
  const { mouseX, mouseY, ringX, ringY, isHovered, isVisible } = useCursor()
  
  if (!isVisible) return null

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovered ? 48 : 32,
          height: isHovered ? 48 : 32,
          borderColor: isHovered ? 'rgba(110, 231, 247, 0.8)' : 'rgba(110, 231, 247, 0.4)',
        }}
        className="fixed top-0 left-0 border-[1.5px] rounded-full pointer-events-none z-[9999] hidden md:block"
      />
      
      {/* Inner Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 0 : 1,
          opacity: isHovered ? 0 : 1,
        }}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-[var(--cyan-200)] rounded-full pointer-events-none z-[9999] hidden md:block"
      />
    </>
  )
}




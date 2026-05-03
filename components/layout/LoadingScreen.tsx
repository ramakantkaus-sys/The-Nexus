"use client"
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LETTERS = ['P', 'A', 'R', 'A', 'D', 'O', 'X']

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Only show on first visit per session
    const seen = sessionStorage.getItem('paradox-loaded')
    if (seen) {
      setIsLoading(false)
      return
    }
    
    const timer = setTimeout(() => {
      setIsLoading(false)
      sessionStorage.setItem('paradox-loaded', '1')
    }, 2400)
    
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#000000',
            zIndex: 10000,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', gap: '4px' }}>
            {LETTERS.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: 0.2 + i * 0.08,
                  type: 'spring',
                  stiffness: 300,
                  damping: 20,
                }}
                style={{
                  fontFamily: 'Clash Display, sans-serif',
                  fontSize: 'clamp(48px, 8vw, 80px)',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  lineHeight: 1,
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>
          
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.85, duration: 0.3, ease: 'easeOut' }}
            style={{
              width: '80px',
              height: '2px',
              background: 'var(--gradient-cyan)',
              transformOrigin: 'center',
            }}
          />
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.4 }}
            style={{
              fontFamily: 'Satoshi, sans-serif',
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: 'var(--text-tertiary)',
            }}
          >
            BY RAMAKANT KAUSHIK
          </motion.p>
          
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.6, duration: 0.5, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '2px',
              background: 'var(--gradient-cyan)',
              transformOrigin: 'left',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

"use client"
import { useState, useEffect, useRef } from 'react'

interface UseAnimatedCounterOptions {
  duration?: number    // ms
  start?: number
  decimals?: number
}

export function useAnimatedCounter(
  target: number,
  isVisible: boolean,
  options: UseAnimatedCounterOptions = {}
) {
  const { duration = 1800, start = 0, decimals = 0 } = options
  const [count, setCount] = useState(start)
  const animationRef = useRef<number>()
  const startTimeRef = useRef<number>()

  useEffect(() => {
    if (!isVisible) return

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp
      const elapsed = timestamp - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)
      
      // Cubic ease-out: slows down near target
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = start + (target - start) * eased
      
      setCount(parseFloat(current.toFixed(decimals)))
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate)
      }
    }

    animationRef.current = requestAnimationFrame(animate)
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [target, isVisible, duration, start, decimals])

  return count
}

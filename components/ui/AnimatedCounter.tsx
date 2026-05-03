"use client"
import { useRef, useState } from 'react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter'

interface AnimatedCounterProps {
  target: number
  suffix?: string
  prefix?: string
  decimals?: number
  duration?: number
  className?: string
  style?: React.CSSProperties
}

export function AnimatedCounter({
  target,
  suffix = '',
  prefix = '',
  decimals = 0,
  duration = 1800,
  style = {},
}: AnimatedCounterProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null!)
  
  // Use intersection observer to trigger visibility
  const obsRef = useRef<HTMLDivElement>(null!)
  
  const count = useAnimatedCounter(target, isVisible, { duration, decimals })
  
  return (
    <div
      ref={(el) => {
        obsRef.current = el!
        if (el && !isVisible) {
          const observer = new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                setIsVisible(true)
                observer.disconnect()
              }
            },
            { threshold: 0.5 }
          )
          observer.observe(el)
        }
      }}
      style={style}
    >
      {prefix}{decimals > 0 ? count.toFixed(decimals) : Math.round(count)}{suffix}
    </div>
  )
}

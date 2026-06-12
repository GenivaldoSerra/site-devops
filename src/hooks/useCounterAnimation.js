import { useInView } from 'react-intersection-observer'
import { useState, useEffect, useRef } from 'react'

/**
 * useCounterAnimation — anima um número de 0 até `target` quando entra em viewport
 */
export function useCounterAnimation(target, duration = 2000) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  const [count, setCount] = useState(0)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!inView || startedRef.current) return
    startedRef.current = true

    const startTime = performance.now()
    const isFloat = !Number.isInteger(target)

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // easeOutQuart
      const eased = 1 - Math.pow(1 - progress, 4)
      const value = eased * target
      setCount(isFloat ? parseFloat(value.toFixed(1)) : Math.round(value))
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [inView, target, duration])

  return { ref, count }
}

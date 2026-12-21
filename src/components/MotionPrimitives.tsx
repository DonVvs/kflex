import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView, useScroll, useSpring } from 'framer-motion'

export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="no-print fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#E30016] via-[#FF2438] to-[#E30016]"
    />
  )
}

interface RevealProps {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'none'
  className?: string
  amount?: number | 'some' | 'all'
}

export function Reveal({ children, delay = 0, direction = 'up', className = '', amount = 'some' }: RevealProps & { amount?: number | 'some' | 'all' }) {
  const offsets = {
    up: { y: 28, x: 0 },
    left: { x: -32, y: 0 },
    right: { x: 32, y: 0 },
    none: { x: 0, y: 0 },
  }

  return (
    <motion.div
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.65, delay, ease: EASE_PREMIUM }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerGrid({
  children,
  className = '',
  stagger = 0.07,
}: {
  children: ReactNode
  className?: string
  stagger?: number
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 26, scale: 0.985 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.58, ease: EASE_PREMIUM },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedCounter({
  to,
  suffix = '',
  duration = 1.4,
  startFrom = 0,
}: {
  to: number
  suffix?: string
  duration?: number
  startFrom?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [val, setVal] = useState(startFrom)

  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setVal(Math.round(startFrom + (to - startFrom) * eased))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, duration, startFrom])

  return (
    <span ref={ref} className="tabular-nums" aria-label={`${to}${suffix}`}>
      {val}
      {suffix}
    </span>
  )
}

export function MarqueeBand({
  items,
  tone = 'red',
}: {
  items: string[]
  tone?: 'red' | 'dark'
}) {
  const bg = tone === 'red' ? 'bg-[#E30016] text-white' : 'bg-[#161C23] text-white border-y border-[#2C3642]'
  const dot = tone === 'red' ? 'bg-white/75' : 'bg-[#E30016]'
  const track = [...items, ...items]

  return (
    <div className={`marquee-wrapper relative overflow-hidden py-3.5 sm:py-4 ${bg}`} aria-hidden="true">
      <div className="animate-marquee items-center">
        {track.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center">
            <span className="px-6 font-display text-xs font-bold uppercase tracking-[0.2em] sm:px-8 sm:text-[13px]">
              {item}
            </span>
            <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
          </div>
        ))}
      </div>
    </div>
  )
}

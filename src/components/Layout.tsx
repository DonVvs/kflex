import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { MotionConfig, motion } from 'framer-motion'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollToTopButton } from './ScrollToTopButton'
import { ScrollProgressBar, EASE_PREMIUM } from './MotionPrimitives'

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F5F4F1] text-[#161C23]">
        <ScrollProgressBar />
        <Header />
        <motion.main
          key={pathname}
          initial={{ opacity: 0.9, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: EASE_PREMIUM }}
          className="min-w-0 flex-1"
        >
          {children}
        </motion.main>
        <Footer />
        <ScrollToTopButton />
      </div>
    </MotionConfig>
  )
}

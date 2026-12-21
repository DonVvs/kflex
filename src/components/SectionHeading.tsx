import type { ReactNode } from 'react'
import { Reveal } from './MotionPrimitives'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  theme?: 'light' | 'dark'
  align?: 'left' | 'center'
  action?: ReactNode
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = 'light',
  align = 'left',
  action,
}: SectionHeadingProps) {
  const isDark = theme === 'dark'
  const isCenter = align === 'center'

  return (
    <Reveal>
      <div
        className={`site-section-heading ${isCenter ? 'site-section-heading--center' : ''} ${isDark ? 'site-section-heading--dark' : ''}`}
      >
        <div className="site-section-heading__copy">
          {eyebrow && (
            <div
              className={`site-section-heading__eyebrow mb-3.5 inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${
                isDark ? 'text-[#C8CDD8]' : 'text-[#4A5460]'
              }`}
            >
              <span className="h-[2.5px] w-6 rounded-full bg-[#E30016]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
          )}
          <h2
            className={`site-section-heading__title text-3xl font-bold leading-[1.04] tracking-tight sm:text-4xl lg:text-[3rem] ${
              isDark ? 'text-white' : 'text-[#161C23]'
            }`}
          >
            {title}
          </h2>
          {description && (
            <p
              className={`site-section-heading__description mt-4 text-base leading-relaxed sm:text-[1.0625rem] ${
                isDark ? 'text-[#A3A8B3]' : 'text-[#4A5460]'
              }`}
            >
              {description}
            </p>
          )}
        </div>
        {action && !isCenter && <div className="site-section-heading__action">{action}</div>}
      </div>
    </Reveal>
  )
}

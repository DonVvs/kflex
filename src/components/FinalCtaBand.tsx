import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

interface FinalCtaBandProps {
  title?: string
  description?: string
  primaryLabel?: string
  primaryTo?: string
  secondaryLabel?: string
  secondaryTo?: string
}

export function FinalCtaBand({
  title = 'Let’s create packaging for your next product.',
  description = 'Tell us what you need, and our team will help you explore the right flexible packaging solution.',
  primaryLabel = 'Request a Quote',
  primaryTo = '/quote',
  secondaryLabel = 'Contact Us',
  secondaryTo = '/contact',
}: FinalCtaBandProps) {
  return (
    <section className="site-final-cta relative overflow-hidden bg-[#161C23] py-20 text-white lg:py-28">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="site-final-cta__grid">
          <div className="site-final-cta__copy">
            <div className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/85">
              <span className="h-[2px] w-6 bg-[#E30016]" />
              <span>Start an enquiry</span>
            </div>
            <h2 className="text-4xl font-normal leading-[1.03] tracking-tight sm:text-5xl lg:text-[3.35rem]">
              {title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/90 sm:text-lg">{description}</p>
          </div>

          <div className="site-final-cta__actions flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to={primaryTo}
              className="inline-flex items-center justify-center gap-5 bg-[#E30016] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#B80012]"
            >
              {primaryLabel} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={secondaryTo}
              className="inline-flex items-center justify-center border-b border-white/45 px-2 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

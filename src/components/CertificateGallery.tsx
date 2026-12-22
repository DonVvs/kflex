import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Download, ExternalLink, Maximize2, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { CERTIFICATIONS } from '../data/site'
import { EASE_PREMIUM, StaggerGrid, StaggerItem } from './MotionPrimitives'

interface CertificateGalleryProps {
  columns?: 2 | 4
}

export function CertificateGallery({ columns = 4 }: CertificateGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const active = activeIndex !== null ? CERTIFICATIONS[activeIndex] : null

  useEffect(() => {
    if (activeIndex === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? null : (i + 1) % CERTIFICATIONS.length))
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i === null ? null : (i - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length))
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [activeIndex])

  const gridClass =
    columns === 2 ? 'grid grid-cols-2 gap-3 sm:gap-8' : 'grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4'

  return (
    <>
      <StaggerGrid className={gridClass} stagger={0.08}>
        {CERTIFICATIONS.map((cert, idx) => (
          <StaggerItem key={cert.id}>
            <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D9DDE0] bg-white shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#161C23]/30 hover:shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)]">
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="relative block w-full cursor-zoom-in overflow-hidden bg-[#EAE8E3] p-2 text-left sm:p-4"
                aria-label={`Inspect ${cert.name} certificate`}
              >
                <div className="relative overflow-hidden rounded-md border border-[#D9DDE0] bg-white shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] sm:rounded-lg">
                  <img
                    src={cert.imageUrl}
                    alt={`${cert.name} official certificate (${cert.certificateNo})`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[1/1.414] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#161C23]/0 transition-colors duration-250 group-hover:bg-[#161C23]/25">
                    <span className="inline-flex translate-y-3 items-center gap-1.5 rounded-full bg-[#E30016] px-4 py-2 text-xs font-bold text-white opacity-0 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] transition-all duration-250 group-hover:translate-y-0 group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" /> Inspect Certificate
                    </span>
                  </div>
                </div>
              </button>

              <figcaption className="flex flex-1 flex-col justify-between gap-2.5 border-t border-[#D9DDE0] p-3 sm:gap-3 sm:px-5 sm:py-4">
                <div className="flex items-start justify-between gap-1.5">
                  <div className="min-w-0">
                    <p className="truncate font-display text-xs font-bold text-[#161C23] sm:text-sm">{cert.name}</p>
                    <p className="mt-0.5 truncate font-mono text-[9.5px] text-[#56606C] sm:text-[11px]">
                      {cert.certificateNo}
                    </p>
                  </div>
                  {cert.status === 'renewal-pending' && (
                    <span className="hidden shrink-0 rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-amber-800 sm:inline-block">
                      Renewal
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 pt-0.5 sm:gap-2">
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1 rounded-lg border border-[#D9DDE0] bg-[#F5F4F1] px-2 text-[11px] font-bold text-[#161C23] transition-colors hover:border-[#161C23] hover:bg-[#161C23] hover:text-white sm:gap-1.5 sm:px-3 sm:text-xs"
                  >
                    <ExternalLink className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    <span className="sm:hidden">PDF</span>
                    <span className="hidden sm:inline">Open PDF</span>
                  </a>
                  <a
                    href={cert.pdfUrl}
                    download
                    aria-label={`Download ${cert.name} PDF`}
                    className="inline-flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-lg border border-[#D9DDE0] bg-[#F5F4F1] text-[#4A5460] transition-colors hover:border-[#E30016] hover:bg-[#E30016] hover:text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </a>
                </div>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </StaggerGrid>

      <AnimatePresence>
        {active && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex flex-col bg-[#161C23]/94 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${active.name} certificate viewer`}
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 pb-3 text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold sm:text-base">{active.name}</p>
                <p className="font-mono text-[11px] text-[#A3A8B3]">
                  {active.certificateNo} · {activeIndex + 1} / {CERTIFICATIONS.length}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={active.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Open PDF
                </a>
                <a
                  href={active.pdfUrl}
                  download
                  className="hidden items-center gap-1.5 rounded-lg bg-[#E30016] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#B80012] sm:inline-flex"
                >
                  <Download className="h-3.5 w-3.5" /> Download
                </a>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
                  aria-label="Close certificate viewer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div
              className="relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length)}
                className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#E30016] sm:left-2"
                aria-label="Previous certificate"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.img
                key={active.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                src={active.imageUrl}
                alt={`${active.name} certificate`}
                className="max-h-full max-w-[calc(100%-5.5rem)] rounded-lg bg-white object-contain shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)]"
              />

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % CERTIFICATIONS.length)}
                className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#E30016] sm:right-2"
                aria-label="Next certificate"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

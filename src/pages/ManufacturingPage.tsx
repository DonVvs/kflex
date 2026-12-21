import { PageIntroRays } from '../components/PageIntroRays'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { MANUFACTURING_STAGES } from '../data/manufacturing'
import { FinalCtaBand } from '../components/FinalCtaBand'

export function ManufacturingPage() {
  usePageMeta(
    'Manufacturing Capabilities | Kflex Flexible Packaging',
    'From rotogravure printing and solventless lamination to precision slitting, inspection, and pouching—explore Kflex’s five-stage manufacturing workflow.'
  )

  return (
    <>
      <section className="site-page-intro relative overflow-hidden bg-[#161C23] py-20 text-white lg:py-28">
        <PageIntroRays />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E30016]">Manufacturing</p>
          <h1
            className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-6xl"
          >
            From print to finished packaging.
          </h1>
          <p className="mt-6 max-w-2xl border-l-2 border-[#E30016] pl-5 text-base leading-relaxed text-[#C8CDD8] sm:text-lg">
            Our workflow connects rotogravure printing, solventless lamination, precision slitting, inspection, and
            automated pouching—with a production capacity of{' '}
            <strong className="font-semibold text-white">more than 6,000&nbsp;MT per annum</strong>.
          </p>

          {/* Clean open hairline navigation links across the 5 stages */}
          <div className="site-page-intro__full mt-12 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-6 sm:grid-cols-5">
            {MANUFACTURING_STAGES.map((stage) => (
              <a key={stage.id} href={`#${stage.id}`} className="group block">
                <span className="font-mono text-[10.5px] text-[#E30016]">{stage.step}</span>
                <p
                  className="mt-1 text-base text-white transition-colors group-hover:text-[#FF6A6E] sm:text-lg"
                >
                  {stage.shortTitle}
                </p>
                <p className="text-[11.5px] text-[#A9B2BC]">{stage.title}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="divide-y divide-[#D9DDE0] bg-white">
        {MANUFACTURING_STAGES.map((stage, idx) => {
          const reversed = idx % 2 === 1
          return (
            <div key={stage.id} id={stage.id} className="scroll-mt-24 py-16 lg:py-24">
              <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE8E3]">
                    <img
                      src={stage.image}
                      alt={stage.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E30016]">
                    Stage {stage.step} of 05
                  </span>
                  <h2
                    className="mt-2.5 text-3xl font-bold tracking-[-0.02em] text-[#161C23] sm:text-4xl"
                  >
                    {stage.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#4A5460] sm:text-base">{stage.summary}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-[#D9DDE0] pt-5">
                    {stage.details.map((d) => (
                      <li key={d} className="flex items-start gap-3 text-sm leading-relaxed text-[#161C23]">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#E30016]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-l-2 border-[#161C23] pl-4 text-xs leading-relaxed text-[#4A5460]">
                    <span className="font-semibold text-[#161C23]">In-process check:</span> {stage.checkpoints}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </section>

      <section className="border-t border-[#D9DDE0] bg-[#F5F4F1] py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="max-w-2xl text-sm leading-relaxed text-[#4A5460]">
            <strong className="text-[#161C23]">Machine capacities &amp; technical specs:</strong> Specific press
            colours, web widths, reel outer diameters, and pouch sizing limits are confirmed during technical review
            with Kflex’s production team.
          </p>
          <Link
            to="/quality-and-certifications"
            className="inline-flex shrink-0 items-center gap-1.5 border-b border-[#E30016] pb-0.5 text-sm font-semibold text-[#E30016]"
          >
            Quality &amp; Certifications <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <FinalCtaBand />
    </>
  )
}

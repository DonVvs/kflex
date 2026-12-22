import { PageIntroRays } from '../components/PageIntroRays'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { FinalCtaBand } from '../components/FinalCtaBand'
import { INDUSTRIES } from '../data/industries'

export function IndustriesOverviewPage() {
  usePageMeta(
    'Industries Served | Kflex Flexible Packaging',
    'Flexible packaging solutions tailored for snacks & namkeen, biscuits & bakery, food & beverage, FMCG, and agricultural food brands.'
  )

  return (
    <>
      <section className="site-page-intro relative overflow-hidden bg-[#161C23] py-20 text-white lg:py-28">
        <PageIntroRays />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A8B3]">
            <span className="h-[2px] w-5 bg-[#E30016]" />
            <span>Industries</span>
          </div>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
            Packaging built for the demands of your industry.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3A8B3] sm:text-lg">
            Start from your product category to review relevant flexible formats, material considerations, and practical
            next steps for your enquiry.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F4F1] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                to={`/industries/${ind.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#D9DDE0] bg-white transition-all hover:-translate-y-0.5 hover:shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)]"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <img src={ind.image} alt={`${ind.name} packaging example`} loading="lazy" className="h-full w-full object-cover" />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#161C23]/82 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-white backdrop-blur-sm">
                    {ind.index}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-xl font-bold text-[#161C23] transition-colors group-hover:text-[#E30016]">
                    {ind.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4A5460]">{ind.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#D9DDE0] pt-4">
                    {ind.exampleApplications.slice(0, 3).map((app) => (
                      <span
                        key={app}
                        className="rounded bg-[#F5F4F1] px-2 py-1 text-[11px] font-medium text-[#4A5460]"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#161C23] group-hover:text-[#E30016]">
                    Explore solutions <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  )
}

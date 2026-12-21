import { PageIntroRays } from '../components/PageIntroRays'
import { Link } from 'react-router-dom'
import { ArrowRight, FileDown, Globe2 } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { InfrastructureShowcase } from '../components/InfrastructureShowcase'
import { FinalCtaBand } from '../components/FinalCtaBand'
import { SITE } from '../data/site'

export function AboutPage() {
  usePageMeta(
    'About Kflex — Packaging Experience & Manufacturing Precision',
    'Established in 2022 and backed by more than 30 years of family experience in packaging, Kflex develops printed flexible laminates, roll stock, and custom pouches.'
  )

  return (
    <>
      <section className="site-page-intro relative overflow-hidden bg-[#161C23] py-20 text-white lg:py-28">
        <PageIntroRays />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E30016]">About Kflex</p>
          <h1
            className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-6xl"
          >
            Packaging experience. Manufacturing precision.
          </h1>
          <p className="mt-6 max-w-2xl border-l-2 border-[#E30016] pl-5 text-base leading-relaxed text-[#C8CDD8] sm:text-lg">
            Established in {SITE.establishedYear} and backed by more than {SITE.familyExperience} of family
            experience in packaging, Kflex operates with a production capacity of{' '}
              <strong className="font-semibold text-white">more than 6,000&nbsp;MT per annum</strong>—partnering
            with food and FMCG brands to deliver printed laminates, roll stock and custom pouches.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F4F1] py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <blockquote className="border-l-2 border-[#161C23] pl-6">
              <h2
                className="text-3xl font-bold leading-[1.18] tracking-[-0.015em] text-[#161C23] sm:text-[2.3rem]"
              >
                Built for long-term packaging partnerships.
              </h2>
            </blockquote>
            <p className="mt-6 pl-6 text-sm leading-relaxed text-[#4A5460] sm:text-base">
              Drawing on over three decades of family background in packaging, Kflex was established in{' '}
              {SITE.establishedYear} with a clear focus on disciplined printing, solventless lamination, accurate
              slitting, and reliable pouch conversion.
            </p>
            <p className="mt-4 pl-6 text-sm leading-relaxed text-[#4A5460]">
              We believe buyers deserve straightforward technical conversations—without overstated claims or rushed
              specifications. Share what you pack and how your line runs, and we will discuss practical formats suited
              to your order.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 pl-6">
              <Link
                to="/manufacturing"
                className="btn-shine inline-flex items-center gap-2 rounded-lg bg-[#161C23] px-5 py-3 text-sm font-bold text-white hover:bg-[#E30016]"
              >
                Explore Manufacturing <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/company-profile"
                className="inline-flex items-center gap-1.5 border-b border-[#161C23]/30 pb-0.5 text-sm font-semibold text-[#161C23] hover:border-[#E30016] hover:text-[#E30016]"
              >
                <FileDown className="h-4 w-4 text-[#E30016]" /> Company Profile (PDF)
              </Link>
            </div>
          </div>

          {/* Open hairline-ruled principles — zero boxes */}
          <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                num: '01',
                title: 'Process Discipline',
                body: 'Structured stages from rotogravure print and solventless lamination through slitting and pouch inspection.',
              },
              {
                num: '02',
                title: 'Buyer Clarity',
                body: 'Direct, honest conversations around minimum quantities, structure options, and realistic lead times.',
              },
              {
                num: '03',
                title: 'Format Focus',
                body: 'Printed laminates, roll stock, stand-up, zipper, five-side-seal and centre-seal pouches.',
              },
              {
                num: '04',
                title: 'Global Readiness',
                body: 'Actively serving India while welcoming partnership enquiries from international food and FMCG buyers.',
              },
            ].map((item) => (
              <div key={item.title} className="border-t border-[#161C23]/20 pt-5">
                <span className="font-mono text-[11px] font-semibold text-[#E30016]">{item.num}</span>
                <h3
                  className="mt-2 text-2xl font-semibold text-[#161C23]"
                >
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5460]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frameless real machinery divisions showcase */}
      <InfrastructureShowcase background="white" />

      <section className="border-t border-[#D9DDE0] bg-[#F5F4F1] py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#4A5460]">
              <Globe2 className="h-4 w-4 text-[#E30016]" />
              <span>Market Focus</span>
            </p>
            <h2
              className="mt-3 text-3xl font-bold leading-tight text-[#161C23] sm:text-4xl"
            >
              Serving Indian brands. Exploring international partnerships.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5460]">
              Kflex’s active market is India. Alongside domestic supply, we welcome exploratory enquiries from buyers
              looking for flexible packaging partners across the Middle East, Africa, Mauritius, Australia, Canada,
              the United Kingdom, and the United States.
            </p>
          </div>
          <Link
            to="/quote"
            className="btn-shine inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#E30016] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#B80012]"
          >
            Discuss a Requirement <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <FinalCtaBand />
    </>
  )
}

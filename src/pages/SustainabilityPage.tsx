import { PageIntroRays } from '../components/PageIntroRays'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { FinalCtaBand } from '../components/FinalCtaBand'

export function SustainabilityPage() {
  usePageMeta(
    'Sustainability | Kflex Flexible Packaging',
    'Practical, verifiable sustainability practices in flexible packaging—including solventless lamination, material optimisation discussions, and structure-specific recyclability guidance.'
  )

  return (
    <>
      <section className="site-page-intro relative overflow-hidden bg-[#161C23] py-20 text-white lg:py-28">
        <PageIntroRays />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E30016]">Sustainability</p>
          <h1
            className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-6xl"
          >
            Specific, responsible choices—backed by facts.
          </h1>
          <p className="mt-6 max-w-2xl border-l-2 border-[#E30016] pl-5 text-base leading-relaxed text-[#C8CDD8] sm:text-lg">
            Real progress in flexible packaging comes from practical process choices and accurate material information,
            not broad claims. Here is how Kflex approaches sustainability conversations.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Open hairline-ruled 2×2 editorial grid — zero boxes */}
          <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
            {[
              {
                num: '01',
                title: 'Solventless lamination',
                body: 'Solventless lamination bonds flexible film layers using solvent-free adhesives rather than solvent-based carriers. This removes solvent drying steps during the lamination process and aligns with cleaner operating environments for food and FMCG packaging production.',
              },
              {
                num: '02',
                title: 'Material optimisation discussions',
                body: 'Specifying the right film gauges and structure for a product’s actual distribution needs helps avoid unnecessary material usage. Any structure adjustment or downgauging option is evaluated carefully against seal strength, machinability, and shelf requirements.',
              },
              {
                num: '03',
                title: 'Honest guidance on recyclability',
                body: 'In the real world, recyclability of flexible packaging depends directly on the exact polymer structure chosen and the collection and recycling infrastructure available in the destination market. Where brands want to explore recyclable-ready or mono-material options, suitability is reviewed on a technical, product-specific basis.',
              },
              {
                num: '04',
                title: 'SEDEX / SMETA 4-Pillar compliance',
                body: 'Kflex holds a SEDEX/SMETA 4-Pillar registration (Certificate No. ICI/4866303/24, issued by ICI UK), covering assessment areas across labour standards, health and safety, environment, and business ethics.',
              },
            ].map((item) => (
              <article key={item.num} className="border-t border-[#161C23]/20 pt-6">
                <span className="font-mono text-[11px] font-semibold text-[#E30016]">{item.num}</span>
                <h2
                  className="mt-2.5 text-2xl font-semibold text-[#161C23] sm:text-[1.85rem]"
                >
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5460] sm:text-[15px]">{item.body}</p>
              </article>
            ))}
          </div>

          <blockquote className="mt-16 max-w-3xl border-l-2 border-[#E30016] pl-6">
            <p
              className="text-xl font-semibold leading-snug text-[#161C23] sm:text-2xl"
            >
              Structure-specific reporting, never blanket claims.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5460]">
              Kflex avoids broad claims that all flexible laminates are universally recyclable. If your brand has
              sustainability or EPR reporting goals, share your target market and product requirements so we can
              discuss verifiable, structure-specific information.
            </p>
          </blockquote>

          <div className="mt-10 pl-6">
            <Link
              to="/quote"
              className="btn-shine inline-flex items-center gap-2 rounded-lg bg-[#E30016] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#B80012]"
            >
              Discuss Material Options <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  )
}

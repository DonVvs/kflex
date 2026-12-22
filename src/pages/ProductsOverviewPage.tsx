import { PageIntroRays } from '../components/PageIntroRays'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { FinalCtaBand } from '../components/FinalCtaBand'
import { PRODUCTS } from '../data/products'

export function ProductsOverviewPage() {
  usePageMeta(
    'Flexible Packaging Products | Kflex',
    'Explore printed flexible laminates, roll stock packaging films, stand-up pouches, zipper pouches, five-side-seal pouches, and centre-seal pouches.'
  )

  const [filter, setFilter] = useState<'All' | 'Film & Laminates' | 'Pouch Formats'>('All')
  const items = filter === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)

  return (
    <>
      <section className="site-page-intro relative overflow-hidden bg-[#161C23] py-20 text-white lg:py-28">
        <PageIntroRays />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A8B3]">
            <span className="h-[2px] w-5 bg-[#E30016]" />
            <span>Products</span>
          </div>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
            Flexible packaging formats built around your product.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3A8B3] sm:text-lg">
            Browse our six core product lines across printed laminated roll stock and converted flexible pouches. Every
            structure is reviewed against your product, filling setup, and order specifications.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F4F1] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex rounded-lg border border-[#D9DDE0] bg-white p-1">
              {(['All', 'Film & Laminates', 'Pouch Formats'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
                    filter === tab ? 'bg-[#161C23] text-white' : 'text-[#4A5460] hover:text-[#161C23]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#56606C]">
              Showing {items.length} of {PRODUCTS.length} product formats
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((product) => (
              <Link
                key={product.slug}
                to={`/products/${product.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#D9DDE0] bg-white transition-all hover:-translate-y-0.5 hover:shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#D9DDE0]">
                  <img
                    src={product.image}
                    alt={`${product.name} — illustrative studio photograph`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#161C23] backdrop-blur-sm">
                    {product.index}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#56606C]">
                    {product.category}
                  </span>
                  <h2 className="mt-2 text-xl font-bold text-[#161C23] group-hover:text-[#E30016]">
                    {product.name}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A5460]">{product.summary}</p>
                  <div className="mt-5 border-t border-[#D9DDE0] pt-4">
                    <p className="text-xs text-[#4A5460]">
                      <strong className="font-medium text-[#161C23]">Typical use:</strong> {product.typicalApplication}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E30016]">
                      View Product Details <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="site-inline-cta mt-12 rounded-2xl border border-[#D9DDE0] bg-white p-6 text-sm text-[#4A5460] sm:flex sm:items-center sm:justify-between sm:p-8">
            <p className="max-w-2xl">
              <strong className="text-[#161C23]">Not sure which format fits your product?</strong> Share your product
              type, pack weight, and filling method—our team can discuss suitable options with you.
            </p>
            <Link
              to="/quote"
              className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-md bg-[#E30016] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B80012] sm:mt-0"
            >
              Ask Our Team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  )
}

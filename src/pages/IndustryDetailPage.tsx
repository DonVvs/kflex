import { PageIntroRays } from '../components/PageIntroRays'
import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getIndustryBySlug } from '../data/industries'
import { PRODUCTS } from '../data/products'
import { usePageMeta } from '../hooks/usePageMeta'
import { FinalCtaBand } from '../components/FinalCtaBand'

export function IndustryDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const industry = slug ? getIndustryBySlug(slug) : undefined

  usePageMeta(
    industry ? industry.seoTitle : 'Industry | Kflex',
    industry ? industry.seoDescription : 'Flexible packaging tailored to industry applications.'
  )

  if (!industry) {
    return <Navigate to="/industries" replace />
  }

  const matchedProducts = PRODUCTS.filter((p) => industry.recommendedProductSlugs.includes(p.slug))

  return (
    <>
      <section className="relative overflow-hidden bg-[#161C23] py-16 text-white lg:py-24">
        <PageIntroRays />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            to="/industries"
            className="mb-8 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#A3A8B3] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Industries
          </Link>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E30016]">
                Industry {industry.index}
              </span>
              <h1
                className="mt-3 text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] sm:text-5xl"
              >
                {industry.name} Packaging
              </h1>
              <p className="mt-5 max-w-2xl border-l-2 border-[#E30016] pl-5 text-base leading-relaxed text-[#C8CDD8] sm:text-lg">
                {industry.heroLead}
              </p>
              <div className="mt-8">
                <Link
                  to={`/quote?industry=${encodeURIComponent(industry.name)}`}
                  className="btn-shine inline-flex items-center gap-2 rounded-lg bg-[#E30016] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#B80012]"
                >
                  Request a Quote for {industry.shortName} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden bg-[#1D252E]">
                <img src={industry.image} alt={`${industry.name} packaging formats`} className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              className="text-2xl font-semibold text-[#161C23] sm:text-3xl"
            >
              Key packaging considerations
            </h2>
            <div className="mt-6 divide-y divide-[#D9DDE0] border-y border-[#161C23]/20">
              {industry.challenges.map((c) => (
                <div key={c.title} className="py-5">
                  <h3 className="font-display text-base font-bold text-[#161C23]">{c.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A5460]">{c.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#E30016] pt-6 lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E30016]">Example applications</p>
            <h2
              className="mt-2 text-2xl font-semibold text-[#161C23]"
            >
              Products commonly packed
            </h2>
            <ul className="mt-5 divide-y divide-[#D9DDE0]">
              {industry.exampleApplications.map((app) => (
                <li key={app} className="flex items-center gap-3 py-3 text-sm text-[#161C23]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E30016]" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-[#56606C]">
              Final laminate structures and formats depend on your specific product formulation, shelf goals, and
              filling machine setup.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#D9DDE0] bg-[#F5F4F1] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2
            className="text-2xl font-semibold text-[#161C23] sm:text-3xl"
          >
            Relevant packaging formats
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-5 sm:gap-8 lg:grid-cols-4">
            {matchedProducts.map((p) => (
              <Link key={p.slug} to={`/products/${p.slug}`} className="group block">
                <div className="aspect-[4/3] overflow-hidden bg-[#EAE8E3]">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <h3
                  className="mt-3 text-base font-semibold text-[#161C23] group-hover:text-[#E30016]"
                >
                  {p.name}
                </h3>
                <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#E30016]">
                  View format <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand
        title={`Planning ${industry.shortName.toLowerCase()} packaging?`}
        description="Share your product details and pack sizes—our team will discuss formats suited to your line."
        primaryTo={`/quote?industry=${encodeURIComponent(industry.name)}`}
      />
    </>
  )
}

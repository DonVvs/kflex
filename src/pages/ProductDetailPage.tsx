import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getProductBySlug, PRODUCTS } from '../data/products'
import { usePageMeta } from '../hooks/usePageMeta'
import { FinalCtaBand } from '../components/FinalCtaBand'

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? getProductBySlug(slug) : undefined

  usePageMeta(
    product ? product.seoTitle : 'Product | Kflex',
    product ? product.seoDescription : 'Flexible packaging products manufactured by Kflex.'
  )

  if (!product) {
    return <Navigate to="/products" replace />
  }

  const related = PRODUCTS.filter((p) => product.relatedSlugs.includes(p.slug))

  return (
    <>
      {/* 1. Split-Layout Technical Product Hero */}
      <section className="border-b border-[#D9DDE0] bg-white">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
          {/* Left Technical Specification & Intro Panel */}
          <div className="flex flex-col justify-between border-b border-[#D9DDE0] px-5 py-8 sm:px-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:py-12 lg:pr-10">
            <div className="flex items-center justify-between gap-4 border-b border-[#D9DDE0] pb-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#56606C]">
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 font-semibold text-[#161C23] transition-colors hover:text-[#E30016]"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Products
              </Link>
              <span>SPEC / {product.index}</span>
            </div>

            <div className="py-8 lg:py-10">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#E30016]">
                <i className="tech-dot" aria-hidden="true" />
                {product.category}
              </p>
              <h1 className="mt-3 text-3xl font-medium leading-[1.06] tracking-[-0.025em] text-[#161C23] sm:text-4xl lg:text-[3.1rem]">
                {product.name}
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-[#4A5460] sm:text-base">{product.heroLead}</p>

              {/* Compact hairline spec facts */}
              <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#D9DDE0] py-4 text-xs">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#56606C]">Format ID</dt>
                  <dd className="mt-1 font-semibold text-[#161C23] tabular-nums">KF-{product.index}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#56606C]">Supply</dt>
                  <dd className="mt-1 font-semibold text-[#161C23]">Custom to spec</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to={`/quote?product=${encodeURIComponent(product.name)}`}
                  className="inline-flex min-h-[48px] items-center gap-2 bg-[#E30016] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B80012]"
                >
                  Request a Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/manufacturing"
                  className="border-b border-[#161C23] pb-1 text-sm font-semibold text-[#161C23] transition-colors hover:border-[#E30016] hover:text-[#E30016]"
                >
                  See Our Process
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#D9DDE0] pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#56606C]">
              <span>Barabanki Facility</span>
              <span>Kflex Technical Sheet</span>
            </div>
          </div>

          {/* Right Inset Framed Media Panel */}
          <div className="flex flex-col justify-between bg-[#F5F4F1] p-5 sm:p-8 lg:col-span-7 lg:p-10">
            <div className="flex items-center justify-between border-b border-[#D9DDE0] pb-3.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#56606C]">
              <span>FIG. {product.index} — PRIMARY VIEW</span>
              <span>{product.shortName}</span>
            </div>

            <div className="relative my-5 border border-[#161C23]/20 bg-white p-2 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)]">
              <span className="tech-corner tech-corner--dark-tl" aria-hidden="true" />
              <span className="tech-corner tech-corner--dark-tr" aria-hidden="true" />
              <span className="tech-corner tech-corner--dark-bl" aria-hidden="true" />
              <span className="tech-corner tech-corner--dark-br" aria-hidden="true" />
              <div className="aspect-[4/3] overflow-hidden bg-[#EAE8E3]">
                <img
                  src={product.image}
                  alt={`${product.name} — primary studio visual`}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="grid gap-5 border-t border-[#D9DDE0] pt-5 sm:grid-cols-2">
              {product.secondaryImages.map((img, i) => (
                <figure key={img.src}>
                  <div className="relative border border-[#D9DDE0] bg-white p-1">
                    <div className="aspect-[16/10] overflow-hidden bg-[#EAE8E3]">
                      <img
                        src={img.src}
                        alt={img.caption}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-2 flex items-baseline gap-2 text-xs text-[#4A5460]">
                    <span className="font-mono text-[10px] font-semibold text-[#E30016]">0{i + 1}</span>
                    <span>{img.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Open Editorial Applications & Format Advantage */}
      <section className="bg-[#F5F4F1] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <div className="border-t border-[#161C23]/20 pt-6 lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E30016]">Where it can be used</p>
            <h2
              className="mt-2 text-2xl font-semibold text-[#161C23] sm:text-3xl"
            >
              Typical applications
            </h2>
            <p className="mt-2 text-xs text-[#4A5460]">
              Subject to product review and technical suitability confirmation with Kflex:
            </p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {product.applications.map((app) => (
                <li key={app} className="flex items-start gap-2.5 border-b border-[#D9DDE0] pb-2.5 text-sm text-[#161C23]">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#E30016]" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#E30016] pt-6 lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E30016]">Format advantage</p>
            <h2
              className="mt-2 text-2xl font-semibold text-[#161C23] sm:text-3xl"
            >
              {product.formatBenefitTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4A5460] sm:text-base">{product.formatBenefitBody}</p>
            <div className="mt-8 border-l-2 border-[#161C23] pl-5">
              <p className="text-sm font-semibold text-[#161C23]">
                Need {product.shortName.toLowerCase()} for your product?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A5460]">
                Share your product, target pack size, and approximate quantity—our team will discuss suitable options.
              </p>
              <Link
                to={`/quote?product=${encodeURIComponent(product.name)}`}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E30016] hover:underline"
              >
                Start a quote enquiry <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* 4. Open Hairline-Ruled Spec Table — zero boxes */}
        <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-2 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <h2
              className="text-2xl font-semibold text-[#161C23] sm:text-3xl"
            >
              Available options &amp; specifications
            </h2>
            <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#56606C]">
              Confirmed against product &amp; order requirements
            </span>
          </div>
          <dl className="divide-y divide-[#D9DDE0] border-y border-[#161C23]/20">
            {product.options.map((opt) => (
              <div key={opt.label} className="grid gap-1.5 py-4 sm:grid-cols-12 sm:gap-6">
                <dt className="text-sm font-semibold text-[#161C23] sm:col-span-4">{opt.label}</dt>
                <dd className="text-sm text-[#4A5460] sm:col-span-8">{opt.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 5. Frameless Related Products */}
      <section className="border-t border-[#D9DDE0] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2
            className="text-2xl font-semibold text-[#161C23] sm:text-3xl"
          >
            Related packaging formats
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {related.map((rel) => (
              <Link key={rel.slug} to={`/products/${rel.slug}`} className="group block">
                <div className="aspect-[4/3] overflow-hidden bg-[#EAE8E3]">
                  <img
                    src={rel.image}
                    alt={rel.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <h3
                  className="mt-3.5 text-lg font-semibold text-[#161C23] group-hover:text-[#E30016]"
                >
                  {rel.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#4A5460]">{rel.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand
        title={`Need ${product.shortName.toLowerCase()} for your product?`}
        description="Share your product, pack size and approximate quantity—our team will respond after reviewing your specifications."
        primaryTo={`/quote?product=${encodeURIComponent(product.name)}`}
      />
    </>
  )
}

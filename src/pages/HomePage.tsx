import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  FileDown,
  Globe2,
  Layers,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { usePageMeta } from '../hooks/usePageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { FinalCtaBand } from '../components/FinalCtaBand'
import { CertificateGallery } from '../components/CertificateGallery'
import { InfrastructureShowcase } from '../components/InfrastructureShowcase'
import { KFlexLogo } from '../components/KFlexLogo'
import ScrollExpand from '../components/ScrollExpand'
import {
  EASE_PREMIUM,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives'
import { PRODUCTS } from '../data/products'
import { INDUSTRIES } from '../data/industries'
import { MANUFACTURING_STAGES } from '../data/manufacturing'
import { FAQS } from '../data/faqs'
import { PROCESS_JOURNEY, PRODUCT_TO_PACKAGING, SITE } from '../data/site'

const PORTFOLIO_ITEMS = [
  {
    title: 'Multi-Layer Barrier Laminate',
    category: 'Laminates',
    format: 'Printed Flexible Laminate',
    industry: 'Snacks & Dry Foods',
    capability: 'Rotogravure + Solventless Lamination',
    image: '/images/prod-laminates.jpg',
    href: '/products/printed-flexible-laminates',
  },
  {
    title: 'Printed Laminated Film Reels',
    category: 'Roll Stock',
    format: 'Precision-Slit Roll Stock',
    industry: 'Biscuits & Bakery',
    capability: 'Registered Print + Tension Slitting',
    image: '/images/prod-rollstock.jpg',
    href: '/products/roll-stock-packaging-films',
  },
  {
    title: 'Matte Gusseted Stand-Up Trio',
    category: 'Pouches',
    format: 'Stand-Up Pouch',
    industry: 'Namkeen & FMCG',
    capability: 'Gusset Forming + Heat Seal Control',
    image: '/images/prod-standup.jpg',
    href: '/products/stand-up-pouches',
  },
  {
    title: 'Reclosable Barrier Zipper Pack',
    category: 'Pouches',
    format: 'Zipper Pouch',
    industry: 'Multi-Serve Food',
    capability: 'Press-to-Close Track Integration',
    image: '/images/prod-zipper.jpg',
    href: '/products/zipper-pouches',
  },
  {
    title: 'Structured Five-Panel Box Pack',
    category: 'Pouches',
    format: 'Five-Side-Seal Pouch',
    industry: 'FMCG & Specialty Dry Goods',
    capability: 'Flat-Bottom Corner Gusseting',
    image: '/images/prod-five-side-seal.jpg',
    href: '/products/five-side-seal-pouches',
  },
  {
    title: 'Rear Fin-Seal Retail Pouch',
    category: 'Pouches',
    format: 'Centre-Seal Pouch',
    industry: 'Snacks, Spices & Staples',
    capability: 'Consistent Fin-Seal Conversion',
    image: '/images/prod-centre-seal.jpg',
    href: '/products/centre-seal-pouches',
  },
]

export function HomePage() {
  usePageMeta(
    'Kflex — Precision Flexible Packaging, Laminates & Custom Pouches',
    'Printed flexible laminates, roll stock and custom pouches for food and FMCG brands—manufactured in India with attention to quality, consistency and your product requirements.'
  )

  const [activeStageIdx, setActiveStageIdx] = useState(0)
  const [portfolioFilter, setPortfolioFilter] = useState<'All' | 'Laminates' | 'Roll Stock' | 'Pouches'>('All')
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  // Preload manufacturing stage images for instant zero-flicker transitions
  useEffect(() => {
    MANUFACTURING_STAGES.forEach((stage) => {
      const img = new Image()
      img.src = stage.image
    })
  }, [])

  const activeStage = MANUFACTURING_STAGES[activeStageIdx]
  const filteredPortfolio =
    portfolioFilter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === portfolioFilter)

  // Asymmetric Bento Split: 2 spotlight heroes + 4 companion formats
  const heroLaminate = PRODUCTS[0] // Printed Flexible Laminates
  const heroStandup = PRODUCTS[2] // Stand-Up Pouches
  const secondaryProducts = [PRODUCTS[1], PRODUCTS[3], PRODUCTS[4], PRODUCTS[5]]

  return (
    <>
      <section className="home-scroll-intro" aria-label="Kflex introduction">
        <ScrollExpand
          src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
          alt=""
          title={
            <span className="home-scroll-intro__identity">
              <KFlexLogo variant="dark" className="home-scroll-intro__logo" />
              <span>Packaging that protects what matters.</span>
              <a href="#home-hero" className="home-scroll-intro__enter">Enter website <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
            </span>
          }
          scrollHint="Scroll to continue"
          useWindowScroll
          titleExitAtEnd
          scrollDistance={0.55}
          smoothing={0.05}
          holdDistance={0}
          className="home-scroll-intro__expand"
        />
      </section>
      {/* Product-led split-layout-technical hero */}
      <section id="home-hero" className="home-hero" aria-labelledby="home-hero-title">
        <div className="home-hero__grid">
          {/* Left Editorial & Technical Spec Panel */}
          <div className="home-hero__content">
            {/* Top technical rail */}
            <div className="home-hero__rail" aria-hidden="true">
              <span><i className="tech-dot" /> KFLEX / FLEXIBLE PACKAGING</span>
              <span>SPEC 01 · IN-UP 225302</span>
            </div>

            <div className="home-hero__body">
              <p className="home-hero__eyebrow">Precision packaging manufacturer</p>
              <h1 id="home-hero-title">Flexible packaging, built around your product.</h1>
              <p className="home-hero__lead">
                Printed laminates, roll stock and custom pouches for food and FMCG brands.
                Share your product, pack size and filling process so our team can discuss a suitable format and production requirements.
              </p>

              {/* Compact 2-column specification block */}
              <dl className="home-hero__specs" aria-label="Manufacturing highlights">
                <div>
                  <dt>Annual Capacity</dt>
                  <dd>{SITE.annualCapacity} / yr</dd>
                </div>
                <div>
                  <dt>Core Processes</dt>
                  <dd>Rotogravure · Solventless</dd>
                </div>
                <div>
                  <dt>Product Range</dt>
                  <dd>06 Flexible Formats</dd>
                </div>
                <div>
                  <dt>Compliance</dt>
                  <dd>ISO 22000 · BRCGS · SEDEX</dd>
                </div>
              </dl>

              <div className="home-hero__actions">
                <Link to="/quote" className="home-hero__primary">
                  Discuss your requirements <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/products" className="home-hero__secondary">
                  View packaging formats <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="home-hero__foot">
              <Link to="/quality-and-certifications">Quality certificates <ArrowUpRight className="h-3 w-3" aria-hidden="true" /></Link>
              <Link to="/sustainability">Sustainability approach <ArrowUpRight className="h-3 w-3" aria-hidden="true" /></Link>
              <a href="#about-intro" aria-label="Scroll to learn about Kflex">
                About Kflex <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Inset Technical Media Panel */}
          <div className="home-hero__media">
            {/* Top dark metadata rail */}
            <div className="home-hero__media-rail" aria-hidden="true">
              <span>FIG. 01 — PACKAGING SYSTEM</span>
              <span>EST. {SITE.establishedYear}</span>
            </div>

            {/* Premium inset framed media window with corner markers */}
            <div className="home-hero__frame">
              <span className="tech-corner tech-corner--tl" aria-hidden="true" />
              <span className="tech-corner tech-corner--tr" aria-hidden="true" />
              <span className="tech-corner tech-corner--bl" aria-hidden="true" />
              <span className="tech-corner tech-corner--br" aria-hidden="true" />
              <img
                src="/images/hero-packaging.jpg"
                alt="Flexible stand-up pouches and printed packaging roll stock"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            {/* Bottom dark metadata rail */}
            <div className="home-hero__media-foot">
              <span>Pouches / Laminates / Roll stock</span>
              <span>Barabanki, India</span>
            </div>
          </div>
        </div>
      </section>
      <div className="home-capability-strip" aria-label="Kflex manufacturing capabilities">
        <span>Manufactured in India</span>
        <span>{SITE.annualCapacity} annual capacity</span>
        <span>Rotogravure printing</span>
        <span>Solventless lamination</span>
      </div>

      {/* ─── SECTION 2: COMPANY INTRO (CLEAN, OPEN EDITORIAL) ───────────── */}
      <section id="about-intro" className="relative bg-[#F5F4F1] py-12 lg:py-14">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <Reveal direction="left" className="lg:col-span-7">
            <div className="relative">
              <div className="overflow-hidden bg-[#EAE8E3]">
                <img
                  src="/images/factory-intro.jpg"
                  alt="Kflex Expert ExperPAC 3000 rotogravure printing press line"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>
              <div className="mt-3 flex justify-between border-t border-[#161C23]/30 pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#4A5460]">
                <span>01 / Kflex manufacturing</span><span>Barabanki, India</span>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" className="lg:col-span-5 lg:pt-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E30016]">
              About Kflex
            </p>
            <h2
              className="mt-3 text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-[#161C23] sm:text-4xl lg:text-[2.65rem]"
            >
              Packaging experience.
              <br />
              Manufacturing precision.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4A5460]">
              Established in {SITE.establishedYear} and backed by more than {SITE.familyExperience} of family
              experience in packaging, Kflex works with food and FMCG brands to develop printed laminates, roll stock
              and flexible pouches suited to their products.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4A5460]">
              Manufactured from our Barabanki facility, every project pairs a disciplined{' '}
              <Link to="/manufacturing" className="font-semibold text-[#161C23] underline decoration-[#E30016] underline-offset-4 hover:text-[#E30016]">
                printing and lamination workflow
              </Link>{' '}
              with straightforward, responsive buyer guidance.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-4 border-b border-[#161C23] pb-2 text-sm font-semibold text-[#161C23] transition-colors hover:border-[#E30016] hover:text-[#E30016]"
              >
                Discover Kflex <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/company-profile"
                className="inline-flex items-center gap-1.5 border-b border-[#161C23]/30 pb-0.5 text-sm font-semibold text-[#161C23] transition-colors hover:border-[#E30016] hover:text-[#E30016]"
              >
                <FileDown className="h-4 w-4 text-[#E30016]" /> Company Profile (PDF)
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="mx-auto mt-7 grid max-w-7xl grid-cols-2 gap-5 border-t border-[#D9DDE0] px-5 pt-5 sm:grid-cols-4 sm:px-8">
          {[
            { value: '2022', label: 'Established' },
            { value: '30+', label: 'Years of family experience' },
            { value: '6', label: 'Core packaging formats' },
            { value: '4', label: 'Certificate documents' },
          ].map((item) => (
            <div key={item.label} className="flex items-baseline gap-2.5">
              <span className="font-display text-2xl font-semibold text-[#161C23]">{item.value}</span>
              <span className="text-xs text-[#56606C]">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── SIGNATURE FRAMELESS INFRASTRUCTURE DIVISIONS (REFERENCE STYLE) ─ */}
      <InfrastructureShowcase background="white" />

      {/* ─── SECTION 3: ASYMMETRIC BENTO PRODUCT SHOWCASE ───────────────── */}
      <section className="border-t border-[#D9DDE0] bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Products"
            title="Flexible packaging for the products people choose every day."
            description="Six core formats spanning printed multi-layer laminates, precision roll stock, and custom converted pouches."
            action={
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9DDE0] bg-[#F5F4F1] px-4 py-2.5 text-sm font-bold text-[#161C23] transition-all hover:border-[#E30016] hover:text-[#E30016]"
              >
                All 6 products <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          {/* Row 1: Editorial Spotlight Pair (7 / 5 asymmetric split) */}
          <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-6 lg:grid-cols-12">
            {[
              { product: heroLaminate, span: 'lg:col-span-7', height: 'h-[280px] sm:h-[380px] lg:h-[430px]' },
              { product: heroStandup, span: 'lg:col-span-5', height: 'h-[280px] sm:h-[380px] lg:h-[430px]' },
            ].map(({ product, span, height }, i) => (
              <Reveal key={product.slug} delay={i * 0.1} className={span}>
                <Link
                  to={`/products/${product.slug}`}
                  className={`studio-product-feature group relative flex ${height} w-full flex-col justify-end overflow-hidden rounded-2xl bg-[#161C23] p-5 text-white shadow-[0_24px_50px_-24px_rgba(22,28,35,0.3)] sm:rounded-3xl sm:p-8 lg:p-9`}
                >
                  <img
                    src={product.image}
                    alt={`${product.name} — illustrative studio mockup`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#161C23]/92 via-[#161C23]/35 to-transparent transition-opacity duration-300 group-hover:from-[#161C23]/95"
                    aria-hidden="true"
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-wider text-white backdrop-blur-sm">
                        {product.index} · {product.category}
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-bold leading-tight sm:text-3xl">
                        {product.name}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#E5E7EB]">{product.summary}</p>
                    </div>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E30016] text-white transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Row 2: 4 Companion Format Cards (2-col on mobile for quick scanning!) */}
          <StaggerGrid className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-6 lg:grid-cols-4" stagger={0.07}>
            {secondaryProducts.map((product) => (
              <StaggerItem key={product.slug}>
                <Link
                  to={`/products/${product.slug}`}
                  className="studio-product-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#D9DDE0] bg-[#F5F4F1] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#161C23]/20 hover:bg-white hover:shadow-[0_24px_46px_-22px_rgba(22,28,35,0.2)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE8E3]">
                    <img
                      src={product.image}
                      alt={`${product.name} — illustrative studio mockup`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-[#161C23]/82 px-2 py-0.5 font-mono text-[9.5px] font-medium text-white backdrop-blur-sm sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[10px]">
                      {product.index}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                    <p className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-[#E30016] sm:block">
                      {product.category}
                    </p>
                    <h3 className="font-display text-[14px] font-bold leading-snug text-[#161C23] transition-colors group-hover:text-[#E30016] sm:mt-1.5 sm:text-lg">
                      {product.shortName}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 flex-1 text-[11.5px] leading-relaxed text-[#4A5460] sm:mt-2 sm:line-clamp-none sm:text-xs">
                      {product.summary}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-bold text-[#161C23] group-hover:text-[#E30016] sm:mt-4 sm:gap-1.5 sm:text-xs">
                      View <span className="hidden sm:inline">Product</span>{' '}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                  <span
                    className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-[#E30016] transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ─── SECTION 4: INDUSTRIES + MATRIX (WARM SAND) ─────────────────── */}
      <section className="border-t border-[#D9DDE0] bg-[#EAE8E3] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Industries Served"
            title="Built for the demands of your industry."
            description="Start from the product you pack—each industry page outlines suitable formats and how to scope your enquiry."
            action={
              <Link
                to="/industries"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30016] hover:text-[#B80012]"
              >
                All industries <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <StaggerGrid className="mt-10 grid grid-cols-2 gap-3.5 sm:mt-12 sm:gap-5 lg:grid-cols-3" stagger={0.07}>
            {INDUSTRIES.map((ind, idx) => {
              const isLast = idx === INDUSTRIES.length - 1
              return (
                <StaggerItem key={ind.slug} className={isLast ? 'col-span-2 lg:col-span-1' : ''}>
                  <Link
                    to={`/industries/${ind.slug}`}
                    className="studio-industry-card group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D9DDE0] bg-white shadow-[0_10px_28px_-20px_rgba(22,28,35,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E30016]/50 hover:shadow-[0_26px_48px_-22px_rgba(22,28,35,0.28)]"
                  >
                    {/* Bespoke Vector Packaging Artwork */}
                    <div
                      className="relative w-full shrink-0 overflow-hidden"
                    >
                      <img src={ind.image} alt={`${ind.name} packaging example`} loading="lazy" className="aspect-[3/2] w-full object-cover" />
                      <span className="absolute left-2.5 top-2.5 rounded-full bg-[#161C23]/82 px-2 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-sm">
                        {ind.index}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        <h3 className="font-display text-[15px] font-bold leading-snug text-[#161C23] transition-colors group-hover:text-[#E30016] sm:text-base">
                          {ind.name}
                        </h3>
                        <p className="mt-1.5 line-clamp-3 text-[11.5px] leading-relaxed text-[#4A5460] sm:mt-2 sm:line-clamp-none sm:text-xs">
                          {ind.summary}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#161C23] transition-colors group-hover:text-[#E30016] sm:mt-5">
                        Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              )
            })}
          </StaggerGrid>

          {/* Product-to-Packaging Matrix */}
          <Reveal delay={0.1}>
              <div className="mt-14 overflow-hidden rounded-3xl border border-[#D9DDE0] bg-white shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)]">
              <div className="flex flex-col gap-2 border-b border-[#D9DDE0] bg-[#161C23] px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-[#E30016]" />
                  <h3 className="font-display text-base font-bold">Product-to-packaging quick guide</h3>
                </div>
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#A3A8B3]">
                  Illustrative pairings — technical suitability confirmed by Kflex
                </span>
              </div>

              <div className="divide-y divide-[#EAE8E3]">
                {PRODUCT_TO_PACKAGING.map((row) => (
                  <div
                    key={row.product}
                    className="grid gap-3 px-6 py-4 transition-colors hover:bg-[#F5F4F1] sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-3">
                      <Link to={row.href} className="text-sm font-bold text-[#161C23] hover:text-[#E30016]">
                        {row.product}
                      </Link>
                    </div>
                    <div className="sm:col-span-4">
                      <span className="inline-flex rounded-full bg-[#EAE8E3] px-3 py-1 text-xs font-semibold text-[#161C23]">
                        {row.recommended}
                      </span>
                    </div>
                    <div className="text-xs leading-relaxed text-[#4A5460] sm:col-span-4">{row.reason}</div>
                    <div className="sm:col-span-1 sm:text-right">
                      <Link
                        to={row.productHref}
                        aria-label={`View format for ${row.product}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#E30016] hover:underline"
                      >
                        View <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── SECTION 5: LIVE AUTO-ADVANCING MANUFACTURING STAGE ─────────── */}
      <section className="relative overflow-hidden bg-[#161C23] py-20 text-white lg:py-28">
        <div className="bg-engineering-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div
          className="animate-ambient-pulse pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-[#E30016]/18 blur-[130px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            theme="dark"
            eyebrow="Manufacturing Capabilities"
            title="From print to finished packaging."
            description="Review our five production stages, from rotogravure printing and solventless lamination to slitting, inspection and pouch conversion."
            action={
              <div className="flex items-center gap-2.5">
                <Link
                  to="/manufacturing"
                  className="btn-shine inline-flex items-center gap-2 rounded-lg bg-[#E30016] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B80012]"
                >
                  Explore Manufacturing <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            }
          />

          {/* Sliding layoutId Process Step Bar (zero clipping on mobile) */}
          <div className="mt-12 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:flex-nowrap" role="tablist">
            {MANUFACTURING_STAGES.map((stage, idx) => {
              const active = idx === activeStageIdx
              const isLastOdd = idx === MANUFACTURING_STAGES.length - 1
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveStageIdx(idx)
                  }}
                  className={`relative flex min-w-0 items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-colors sm:shrink-0 sm:px-4 sm:py-3 ${
                    isLastOdd ? 'col-span-2 sm:col-span-1' : ''
                  } ${
                    active ? 'border-[#E30016] text-white' : 'border-[#2C3642] bg-[#1D252E] text-[#B8BEC9] hover:border-[#868789]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-mfg-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-[#E30016]"
                    />
                  )}
                  <span className={`relative z-10 shrink-0 font-mono text-[11px] font-medium ${active ? 'text-white/90' : 'text-[#E30016]'}`}>
                    {stage.step}
                  </span>
                  <span className="relative z-10 truncate text-[13px] font-bold sm:hidden">{stage.shortTitle}</span>
                  <span className="relative z-10 hidden whitespace-nowrap text-sm font-bold sm:inline">{stage.title}</span>
                </button>
              )
            })}
          </div>

          {/* Animated Stage Progress Indicator */}
          <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-[#1E222B]">
            <div style={{ width: `${((activeStageIdx + 1) / MANUFACTURING_STAGES.length) * 100}%` }} className="h-full bg-[#E30016] transition-[width] duration-300" />
          </div>

          <nav aria-label="Manufacturing stage details" className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#B8BEC9]">
            {MANUFACTURING_STAGES.map((stage) => (
              <Link key={stage.id} to={`/manufacturing#${stage.id}`} className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-[#E30016]">
                {stage.title}
              </Link>
            ))}
          </nav>

          {/* Crossfading Stage Showcase */}
          <div className="mt-6 overflow-hidden rounded-3xl border border-[#2C3642] bg-[#1D252E]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.36, ease: EASE_PREMIUM }}
                className="grid items-stretch lg:grid-cols-12"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#161C23] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
                  <motion.img
                    initial={{ scale: 1.05 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.75, ease: EASE_PREMIUM }}
                    src={activeStage.image}
                    alt={activeStage.title}
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute left-3.5 top-3.5 rounded-full border border-white/20 bg-[#161C23]/80 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-md sm:left-5 sm:top-5 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                    Stage {activeStage.step} / 05
                  </div>
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{activeStage.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#B8BEC9] sm:text-[15px]">{activeStage.summary}</p>
                    <ul className="mt-6 space-y-3">
                      {activeStage.details.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-sm text-[#E5E7EB]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E30016]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 rounded-xl border border-[#2C3642] bg-[#161C23]/70 p-4">
                    <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#E30016]">Key checkpoint</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#D1D5DB]">{activeStage.checkpoints}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ─── SECTION 6: OFFICIAL CERTIFICATES GALLERY ───────────────────── */}
      <section className="bg-[#F5F4F1] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Quality and Certifications"
            title="Quality built into every stage."
            description="Inspect Kflex’s actual certificates below—click any document to zoom full-screen, or open and download the original PDF."
            action={
              <Link
                to="/quality-and-certifications"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30016] hover:text-[#B80012]"
              >
                Full quality page <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-12">
            <CertificateGallery columns={4} />
          </div>

          <p className="mt-7 max-w-2xl text-sm leading-relaxed text-[#4A5460]">
            For material selection and solventless process choices, read our{' '}
            <Link to="/sustainability" className="font-semibold text-[#161C23] underline decoration-[#E30016] underline-offset-4 hover:text-[#E30016]">
              approach to sustainable flexible packaging
            </Link>.
          </p>

          {/* Open hairline-ruled quality stages — zero boxes */}
          <StaggerGrid className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-3" stagger={0.08}>
            {[
              {
                num: '01 · Incoming',
                title: 'Substrate & artwork readiness',
                body: 'Reviewing film specifications, approved artwork separations, and order criteria before press setup.',
              },
              {
                num: '02 · In-Process',
                title: 'Print, bond & tension discipline',
                body: 'Monitoring print registration, lamination curing, slit width accuracy, and heat-seal consistency.',
              },
              {
                num: '03 · Pre-Dispatch',
                title: 'Inspection & protective packing',
                body: 'Final dimensional and visual verification alongside neat boxing and roll labelling for transport.',
              },
            ].map((item) => (
              <StaggerItem key={item.num}>
                <div className="border-t border-[#161C23]/20 pt-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E30016]">
                    {item.num}
                  </p>
                  <p
                    className="mt-2 text-xl font-semibold text-[#161C23]"
                  >
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5460]">{item.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <div className="home-cert-strip" aria-label="Quality and compliance documents">
        <span>Documentation available for review</span>
        <Link to="/quality-and-certifications">ISO 22000:2018 <ArrowUpRight className="h-3 w-3" aria-hidden="true" /></Link>
        <Link to="/quality-and-certifications">SEDEX / SMETA 4-Pillar <ArrowUpRight className="h-3 w-3" aria-hidden="true" /></Link>
        <Link to="/quality-and-certifications">View all certificates <ArrowRight className="h-3 w-3" aria-hidden="true" /></Link>
      </div>

      {/* ─── SECTION 7: SELECTED PACKAGING / PORTFOLIO ──────────────────── */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-8">
            <SectionHeading
              eyebrow="Selected Formats"
              title="Packaging made for real brands."
              description="Explore core laminate, roll stock, and pouch formats. Unbranded illustrative mockups are shown pending client logo permissions."
            />

            <div className="flex shrink-0 flex-wrap self-start gap-1 border-b border-[#D9DDE0] pb-2">
              {(['All', 'Laminates', 'Roll Stock', 'Pouches'] as const).map((tab) => {
                const active = portfolioFilter === tab
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPortfolioFilter(tab)}
                    className={`relative px-4 py-2 text-xs font-semibold transition-colors ${
                      active ? 'text-[#E30016]' : 'text-[#4A5460] hover:text-[#161C23]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="portfolio-tab-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-x-0 bottom-[-9px] h-[2px] bg-[#E30016]"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-5 inline-flex items-center gap-2 text-xs text-[#4A5460]">
            <span>Illustrative format showcase — client-branded samples shared privately with permission.</span>
          </div>

          <motion.div
            layout
            className={`mt-8 grid grid-cols-2 gap-3 sm:gap-6 ${
              filteredPortfolio.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
            }`}
          >
            <AnimatePresence mode="popLayout">
              {filteredPortfolio.map((item) => (
                <motion.div
                  layout
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                >
                  <Link
                    to={item.href}
                    className="group block h-full overflow-hidden rounded-2xl border border-[#D9DDE0] bg-[#F5F4F1] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)]"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#EAE8E3]">
                      <img
                        src={item.image}
                        alt={`${item.title} — illustrative packaging format`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="p-3.5 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-1 sm:gap-2">
                        <span className="font-mono text-[9.5px] font-medium uppercase tracking-wider text-[#E30016] sm:text-[10.5px]">
                          {item.format}
                        </span>
                        <span className="hidden text-[11px] text-[#56606C] sm:inline">{item.industry}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-[13.5px] font-bold leading-snug text-[#161C23] group-hover:text-[#E30016] sm:mt-2 sm:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-1 hidden text-xs text-[#4A5460] sm:block">{item.capability}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ─── SECTION 8: DOMESTIC & EXPORT ENQUIRIES ─────────────────────── */}
      <section className="border-t border-[#D9DDE0] bg-[#F5F4F1] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="relative grid items-center gap-10 overflow-hidden rounded-3xl bg-[#161C23] p-8 text-white shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)] sm:p-12 lg:grid-cols-12">
              <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
              <div
                className="animate-ambient-pulse pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#E30016]/25 blur-[100px]"
                aria-hidden="true"
              />
              <div className="relative lg:col-span-7">
                <div className="mb-3.5 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF6A6E]">
                  <Globe2 className="h-4 w-4 text-[#E30016]" />
                  <span>Domestic &amp; International Enquiries</span>
                </div>
                <h2 className="text-3xl font-bold leading-[1.06] tracking-tight sm:text-4xl lg:text-[2.75rem]">
                  Manufactured in India.
                  <br />
                  Ready to discuss opportunities worldwide.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#B8BEC9] sm:text-base">
                  Kflex works with Indian businesses and welcomes enquiries from brands and buyers exploring flexible
                  packaging partnerships in international markets.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to="/quote"
                    className="btn-shine inline-flex items-center gap-2 rounded-lg bg-[#E30016] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#B80012]"
                  >
                    Start an Export Enquiry <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-white/50 hover:bg-white/10"
                  >
                    Talk to Our Team
                  </Link>
                </div>
              </div>

              <div className="relative lg:col-span-5">
                <div className="rounded-2xl border border-[#2C3642] bg-[#1D252E]/90 p-6 backdrop-blur-sm">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#A9B2BC]">
                    Active Market
                  </p>
                  <p className="mt-1.5 font-display text-xl font-bold text-white">India (Manufacturing &amp; Supply)</p>

                  <div className="my-5 h-px bg-[#2C3642]" />

                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#A9B2BC]">
                    Open for Partnership Discussions
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SITE.exportDevelopmentMarkets.map((region) => (
                      <span
                        key={region}
                        className="rounded-full border border-[#2C3642] bg-[#161C23] px-3.5 py-1.5 text-xs font-medium text-[#E5E7EB] transition-colors hover:border-[#E30016] hover:text-white"
                      >
                        {region}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-[11.5px] leading-relaxed text-[#A9B2BC]">
                    Looking for a flexible packaging partner in India? Share your country, product, and specifications.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── SECTION 9: 4-STEP WORKING PROCESS ──────────────────────────── */}
      <section className="border-t border-[#D9DDE0] bg-[#EAE8E3] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Working Process"
            title="From your requirement to the finished pack."
            description="A clear four-step journey—even if you are still deciding on your material structure."
          />

          {/* Open editorial columns with top hairline rules — no boxes */}
          <StaggerGrid className="mt-14 grid gap-x-9 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {PROCESS_JOURNEY.map((step) => (
              <StaggerItem key={step.step}>
                <div className="group border-t-2 border-[#161C23]/15 pt-6 transition-colors duration-300 hover:border-[#E30016]">
                  <span className="font-mono text-xs font-semibold tracking-widest text-[#E30016]">
                    STEP {step.step}
                  </span>
                  <h3
                    className="mt-3 text-xl font-semibold leading-snug text-[#161C23]"
                  >
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5460]">{step.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ─── SECTION 10: ANIMATED FAQ ACCORDION ─────────────────────────── */}
      <section className="border-t border-[#D9DDE0] bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="mb-3.5 inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5460]">
              <span className="h-[2.5px] w-6 rounded-full bg-[#E30016]" />
              <span>FAQs</span>
            </div>
            <h2 className="text-3xl font-bold leading-[1.06] tracking-tight text-[#161C23] sm:text-4xl">
              Questions buyers ask first.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4A5460]">
              Straightforward answers about our formats, ordering details, and quotation process.
            </p>
            <Link
              to="/quote"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#E30016] hover:text-[#B80012]"
            >
              Ask a specific question <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="divide-y divide-[#D9DDE0] border-y border-[#D9DDE0]">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#E30016]"
                    >
                      <span
                        className="text-base font-semibold leading-snug text-[#161C23] sm:text-[1.2rem]"
                      >
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#56606C] transition-transform duration-250 ${
                          isOpen ? 'rotate-180 text-[#E30016]' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-6 pr-8 text-sm leading-relaxed text-[#4A5460] sm:text-[15px]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-[#D9DDE0] bg-[#F5F4F1] py-16 lg:py-20" aria-labelledby="home-next-steps">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 border-t border-[#161C23] pt-5 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E30016]">Continue exploring</p>
              <h2 id="home-next-steps" className="mt-3 text-3xl text-[#161C23] sm:text-4xl">Find the detail you need.</h2>
            </div>
            <nav aria-label="More about Kflex" className="grid gap-x-8 gap-y-0 sm:grid-cols-2 lg:col-span-8">
              {[
                { to: '/about', title: 'About Kflex', detail: 'Our background and approach to packaging partnerships.' },
                { to: '/sustainability', title: 'Sustainability approach', detail: 'Practical material and process decisions, explained clearly.' },
                { to: '/company-profile', title: 'Company profile', detail: 'A concise overview of products, capabilities, and credentials.' },
                { to: '/contact', title: 'Contact the Kflex team', detail: 'Ask a question before preparing a full enquiry.' },
              ].map((item) => (
                <Link key={item.to} to={item.to} className="group flex items-start justify-between gap-4 border-t border-[#D9DDE0] py-5">
                  <span>
                    <span className="block text-lg font-semibold text-[#161C23] transition-colors group-hover:text-[#E30016]">{item.title}</span>
                    <span className="mt-1 block max-w-xs text-sm leading-relaxed text-[#4A5460]">{item.detail}</span>
                  </span>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#E30016]" aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* ─── SECTION 11: BOLD KFLEX RED FINAL CTA ──────────────────────── */}
      <FinalCtaBand />
    </>
  )
}

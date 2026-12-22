import { Printer, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { KFlexLogo } from '../components/KFlexLogo'
import { PRODUCTS } from '../data/products'
import { INDUSTRIES } from '../data/industries'
import { MANUFACTURING_STAGES } from '../data/manufacturing'
import { CERTIFICATIONS, SITE } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'

export function CompanyProfilePage() {
  usePageMeta(
    'Company Profile (Printable PDF) | Kflex',
    'Downloadable and print-ready overview of Kflex flexible packaging capabilities, products, industries, and quality standards.'
  )

  return (
    <div className="bg-[#D9DDE0] py-8 print:bg-white print:py-0">
      {/* Toolbar hidden in print */}
      <div className="no-print mx-auto mb-6 flex max-w-[900px] flex-wrap items-center justify-between gap-3 px-4 sm:px-5">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#161C23] hover:text-[#E30016]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to website
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-md bg-[#E30016] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B80012]"
        >
          <Printer className="h-4 w-4" /> Print / Save as PDF
        </button>
      </div>

      {/* A4 Brochure Sheet */}
      <article className="mx-auto max-w-[900px] bg-white shadow-[0_2.8px_2.2px_rgba(0,_0,_0,_0.034),_0_6.7px_5.3px_rgba(0,_0,_0,_0.048),_0_12.5px_10px_rgba(0,_0,_0,_0.06),_0_22.3px_17.9px_rgba(0,_0,_0,_0.072),_0_41.8px_33.4px_rgba(0,_0,_0,_0.086),_0_100px_80px_rgba(0,_0,_0,_0.12)] print:max-w-none print:shadow-none">
        {/* Page 1: Cover */}
        <div className="relative bg-[#161C23] p-6 text-white sm:p-14 print-avoid-break">
          <KFlexLogo variant="dark" className="h-8 w-auto" />
          <p className="mt-12 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E30016]">
            Company Profile · Flexible Packaging
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
            Precision packaging.
            <br />
            Built around your product.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D1D5DB]">
            Printed laminates, roll stock and custom pouches for food and FMCG brands—manufactured in India with
            attention to quality, consistency and your product’s requirements.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 text-xs sm:grid-cols-4">
            <div>
              <p className="font-mono text-[#A9B2BC]">ANNUAL CAPACITY</p>
              <p className="mt-1 text-lg font-bold text-[#FF2438]">{SITE.annualCapacity}</p>
            </div>
            <div>
              <p className="font-mono text-[#A9B2BC]">ESTABLISHED</p>
              <p className="mt-1 text-lg font-bold text-white">{SITE.establishedYear}</p>
            </div>
            <div>
              <p className="font-mono text-[#A9B2BC]">FAMILY EXPERIENCE</p>
              <p className="mt-1 text-lg font-bold text-white">{SITE.familyExperience}</p>
            </div>
            <div>
              <p className="font-mono text-[#A9B2BC]">MANUFACTURING BASE</p>
              <p className="mt-1 text-lg font-bold text-white">{SITE.country}</p>
            </div>
          </div>
        </div>

        {/* Company intro + Products */}
        <div className="p-6 sm:p-14">
          <section className="print-avoid-break">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E30016]">01 · Company Overview</h2>
            <p className="mt-2 text-2xl font-bold text-[#161C23]">Packaging experience. Manufacturing precision.</p>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5460]">
              Established in {SITE.establishedYear} and backed by more than {SITE.familyExperience} of family
              experience in packaging, Kflex works with food and FMCG brands to develop printed laminates, roll stock,
              and flexible pouches suited to their products and packing lines.
            </p>
          </section>

          <section className="mt-10 border-t border-[#D9DDE0] pt-8">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E30016]">02 · Product Range</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {PRODUCTS.map((p) => (
                <div key={p.slug} className="rounded-xl border border-[#D9DDE0] p-4 print-avoid-break">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt={p.name} className="h-14 w-16 rounded-lg object-cover bg-[#D9DDE0]" />
                    <div>
                      <p className="text-sm font-bold text-[#161C23]">{p.name}</p>
                      <p className="text-[11px] text-[#56606C]">{p.category}</p>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#4A5460]">{p.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10 border-t border-[#D9DDE0] pt-8 print-break-before">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E30016]">
              03 · Manufacturing Capabilities
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-5">
              {MANUFACTURING_STAGES.map((s) => (
                <div key={s.id} className="rounded-lg bg-[#F5F4F1] p-3.5 print-avoid-break">
                  <span className="font-mono text-[11px] font-bold text-[#E30016]">{s.step}</span>
                  <p className="mt-1 text-xs font-bold text-[#161C23]">{s.title}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10 grid gap-8 border-t border-[#D9DDE0] pt-8 sm:grid-cols-2 print-avoid-break">
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E30016]">04 · Industries</h2>
              <ul className="mt-3 space-y-1.5 text-sm text-[#161C23]">
                {INDUSTRIES.map((i) => (
                  <li key={i.slug}>• {i.name}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E30016]">
                05 · Quality &amp; Certifications
              </h2>
              <ul className="mt-3 space-y-2 text-xs text-[#161C23]">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.id}>
                    <strong>{c.name}</strong> — <span className="font-mono text-[#4A5460]">{c.certificateNo}</span>
                    <div className="text-[10.5px] text-[#56606C]">
                      {c.category} · {c.expiryLabel}: {c.expiryDate}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-2.5 text-[10px] text-[#56606C]">
                Site details and full scopes listed on the Kflex Quality &amp; Certifications page.
              </p>
            </div>
          </section>

          <footer className="mt-10 flex flex-col justify-between gap-4 border-t border-[#D9DDE0] pt-6 text-xs text-[#4A5460] sm:flex-row">
            <div>
              <p className="font-bold text-[#161C23]">Kflex Flexible Packaging</p>
              <p>{SITE.contactLocationShort} · Enquiries: {SITE.contactEmail}</p>
            </div>
            <p className="max-w-sm text-[11px] text-[#56606C] sm:text-right">
              Serving India. Open to partnership discussions in the Middle East, Africa, Mauritius, Australia, Canada,
              UK, and US.
            </p>
          </footer>
        </div>
      </article>
    </div>
  )
}

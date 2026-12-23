import { Link } from 'react-router-dom'
import { ArrowUpRight, FileDown } from 'lucide-react'
import { KFlexLogo } from './KFlexLogo'
import { PRODUCTS } from '../data/products'
import { INDUSTRIES } from '../data/industries'
import { SITE } from '../data/site'

export function Footer() {
  return (
    <footer className="border-t border-[#2C3642] bg-[#161C23] text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Kflex Home"
              className="inline-block"
            >
              <KFlexLogo variant="dark" className="h-[28px] w-auto" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A3A8B3]">
              Printed laminates, roll stock and custom pouches for food and FMCG brands—manufactured in India with
              attention to quality, consistency and your product’s requirements.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="btn-shine inline-flex items-center gap-1.5 rounded-lg bg-[#E30016] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#B80012]"
              >
                Request a Quote <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/company-profile"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#2C3642] bg-[#1D252E] px-4 py-2.5 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-[#868789]"
              >
                <FileDown className="h-4 w-4 text-[#A3A8B3]" /> Company Profile
              </Link>
            </div>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#A9B2BC]">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/products/${p.slug}`}
                    className="text-sm text-[#D1D5DB] transition-colors hover:text-white"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#A9B2BC]">
              Industries
            </h3>
            <ul className="mt-4 space-y-2.5">
              {INDUSTRIES.map((i) => (
                <li key={i.slug}>
                  <Link
                    to={`/industries/${i.slug}`}
                    className="text-sm text-[#D1D5DB] transition-colors hover:text-white"
                  >
                    {i.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#A9B2BC]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/about" className="text-sm text-[#D1D5DB] transition-colors hover:text-white">
                  About Kflex
                </Link>
              </li>
              <li>
                <Link to="/manufacturing" className="text-sm text-[#D1D5DB] transition-colors hover:text-white">
                  Manufacturing
                </Link>
              </li>
              <li>
                <Link
                  to="/quality-and-certifications"
                  className="text-sm text-[#D1D5DB] transition-colors hover:text-white"
                >
                  Quality &amp; Certifications
                </Link>
              </li>
              <li>
                <Link to="/sustainability" className="text-sm text-[#D1D5DB] transition-colors hover:text-white">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-[#D1D5DB] transition-colors hover:text-white">
                  Contact / Enquiry
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#2C3642] pt-8 text-xs text-[#A9B2BC] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.brandName}. Established {SITE.establishedYear} ·{' '}
            {SITE.contactLocationShort}.
          </p>
          <p>
            Domestic &amp; international enquiries welcome · Final specifications &amp; certifications confirmed on request.
          </p>
        </div>
      </div>
    </footer>
  )
}

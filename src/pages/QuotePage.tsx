import { PageIntroRays } from '../components/PageIntroRays'
import { useSearchParams, Link } from 'react-router-dom'
import { Mail, MapPin, Globe2, Clock, FileDown } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { QuoteForm } from '../components/QuoteForm'
import { SITE } from '../data/site'

export function QuotePage({ mode = 'quote' }: { mode?: 'quote' | 'contact' }) {
  const [params] = useSearchParams()
  const defaultProduct = params.get('product') ?? undefined
  const defaultIndustry = params.get('industry') ?? undefined

  usePageMeta(
    mode === 'contact' ? 'Contact Kflex | Flexible Packaging Enquiries' : 'Request a Quote | Kflex Flexible Packaging',
    'Share your product, packaging format, and approximate quantity with Kflex to request a tailored flexible packaging quote.'
  )

  return (
    <>
      <section className="site-page-intro relative overflow-hidden bg-[#161C23] py-16 text-white lg:py-24">
        <PageIntroRays />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A8B3]">
            <span className="h-[2px] w-5 bg-[#E30016]" />
            <span>{mode === 'contact' ? 'Contact Us' : 'Request a Quote'}</span>
          </div>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
            {mode === 'contact'
              ? 'Let’s talk about your packaging needs.'
              : 'Request a tailored flexible packaging quote.'}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A8B3]">
            Every flexible packaging quotation is reviewed personally against your product, format, structure, and
            order volume. Start with the essentials—optional technical fields can be skipped if unknown.
          </p>
        </div>
      </section>

      <section className="overflow-x-clip bg-[#F5F4F1] py-12 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <QuoteForm defaultProduct={defaultProduct} defaultIndustry={defaultIndustry} />
          </div>

          <aside className="min-w-0 divide-y divide-[#D9DDE0] lg:col-span-4 lg:pt-2">
            <div className="pb-7">
              <h2
                className="text-xl font-semibold text-[#161C23]"
              >
                Enquiry desk
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#4A5460]">
                Share your product and quantity details to start a conversation with our team.
              </p>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E30016]" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#56606C]">Sales Email</p>
                    <p className="break-all font-medium text-[#161C23]">{SITE.contactEmail}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E30016]" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#56606C]">Manufacturing</p>
                    <p className="break-words font-medium leading-snug text-[#161C23]">{SITE.contactLocation}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E30016]" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#56606C]">Quotation Process</p>
                    <p className="text-xs leading-relaxed text-[#4A5460]">
                      All quotes require team review of specifications, structure, and quantity.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="py-7">
              <div className="flex items-center gap-2 text-[#E30016]">
                <Globe2 className="h-4 w-4" />
                <p className="font-mono text-[10.5px] uppercase tracking-wider">International buyers</p>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#4A5460]">
                Select your country and preferred contact method in the form so our team can coordinate comfortably
                across time zones.
              </p>
            </div>

            <div className="pt-7">
              <h3
                className="text-lg font-semibold text-[#161C23]"
              >
                Share internally
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4A5460]">
                Open our print-ready company profile brochure and save it as a PDF to forward to your team.
              </p>
              <Link
                to="/company-profile"
                className="mt-4 inline-flex items-center gap-2 border-b border-[#161C23] pb-1 text-xs font-semibold text-[#161C23] hover:border-[#E30016] hover:text-[#E30016]"
              >
                <FileDown className="h-3.5 w-3.5 text-[#E30016]" /> Open Company Profile (PDF)
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

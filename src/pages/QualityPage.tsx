import { PageIntroRays } from '../components/PageIntroRays'
import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight, MapPin } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { SITE } from '../data/site'
import { CertificateGallery } from '../components/CertificateGallery'
import { FinalCtaBand } from '../components/FinalCtaBand'

export function QualityPage() {
  usePageMeta(
    'Quality and Certifications | Kflex Flexible Packaging',
    'View and download Kflex’s official certificates: ISO 9001:2015, ISO 22000:2018, SEDEX/SMETA 4-Pillar, and BRCGS Global Standards-Foods.'
  )

  return (
    <>
      <section className="site-page-intro relative overflow-hidden bg-[#161C23] py-20 text-white lg:py-28">
        <PageIntroRays />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A8B3]">
            <span className="h-[2px] w-5 bg-[#E30016]" />
            <span>Quality and Certifications</span>
          </div>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
            Quality built into every stage.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3A8B3] sm:text-lg">
            Dependable packaging relies on disciplined checks before press setup, during production, and ahead of
            dispatch—backed by original management system certificates you can inspect or download below.
          </p>
          <div className="mt-8 inline-flex items-start gap-2.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs text-[#D1D5DB]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E30016]" />
            <span>
              <strong className="text-white">Registered Manufacturing Site:</strong> {SITE.contactLocation}
            </span>
          </div>
        </div>
      </section>

      {/* Complete Original Certificate Gallery (PDFs & Full-Size Images) */}
      <section className="bg-[#F5F4F1] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E30016]">Official Certificates</p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#161C23] sm:text-4xl">
              Inspect or download our certificates.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5460]">
              Click any certificate image to zoom full-screen, or open and download the original PDF copy directly.
            </p>
          </div>

          <div className="mt-10">
            <CertificateGallery columns={2} />
          </div>

          <div className="site-inline-cta mt-10 rounded-2xl border border-[#D9DDE0] bg-white p-6 text-sm text-[#4A5460] sm:flex sm:items-center sm:justify-between sm:p-8">
            <p className="max-w-2xl">
              <strong className="text-[#161C23]">Need vendor-onboarding assistance or renewed copies?</strong> Reach
              out with your procurement checklist and our team will share the required documentation.
            </p>
            <Link
              to="/quote"
              className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-md bg-[#161C23] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#E30016] sm:mt-0"
            >
              Contact Quality Desk <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Lab & Inspection Editorial */}
      <section className="border-t border-[#D9DDE0] bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <img
              src="/images/mfg-inspection.jpg"
              alt="Quality inspection of printed flexible laminate film under neutral light"
              className="aspect-[16/10] w-full rounded-2xl border border-[#D9DDE0] object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <h2
              className="text-3xl font-bold tracking-[-0.02em] text-[#161C23]"
            >
              Inspection integrated across production.
            </h2>
            <p className="mt-4 border-l-2 border-[#161C23] pl-5 text-sm leading-relaxed text-[#4A5460] sm:text-base">
              Rather than relying solely on final visual checks, Kflex reviews quality parameters across incoming
              materials, printing, lamination, slitting, and pouch conversion to help keep every batch aligned with
              agreed order specifications.
            </p>
            <ul className="mt-6 divide-y divide-[#D9DDE0] border-t border-[#D9DDE0]">
              {[
                'Artwork, text clarity, and colour alignment review prior to and during printing.',
                'Solventless lamination curing and bond observation before slitting.',
                'Precision slit width, roll tension, and edge cleanliness verification.',
                'Pouch dimension, gusset alignment, and heat-seal visual inspection.',
                'Protective packing and clear labelling prepared for dispatch.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 py-3 text-sm text-[#161C23]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E30016]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  )
}

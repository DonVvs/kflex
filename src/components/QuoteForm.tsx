import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { CheckCircle2, ChevronDown, ChevronUp, FileUp, ShieldCheck, ArrowRight, RotateCcw } from 'lucide-react'
import { SITE } from '../data/site'

interface QuoteFormProps {
  defaultProduct?: string
  defaultIndustry?: string
  compact?: boolean
}

interface QuoteState {
  name: string
  company: string
  email: string
  phone: string
  country: string
  productToPack: string
  packagingType: 'pouch' | 'laminate-roll' | 'unsure'
  quantity: string
  message: string
  // Optional technical fields
  sizeOrWeight: string
  materialStructure: string
  printingReq: string
  deliveryLocation: string
  desiredTimeline: string
  preferredContact: 'email' | 'whatsapp' | 'phone'
  fileName: string
}

const initialState = (defaultProduct?: string, defaultIndustry?: string): QuoteState => ({
  name: '',
  company: '',
  email: '',
  phone: '',
  country: 'India',
  productToPack: defaultIndustry ? `${defaultIndustry}` : '',
  packagingType:
    defaultProduct && defaultProduct.toLowerCase().includes('laminate')
      ? 'laminate-roll'
      : defaultProduct && defaultProduct.toLowerCase().includes('roll')
        ? 'laminate-roll'
        : defaultProduct
          ? 'pouch'
          : 'unsure',
  quantity: '',
  message: defaultProduct ? `Interested in discussing ${defaultProduct}.` : '',
  sizeOrWeight: '',
  materialStructure: '',
  printingReq: '',
  deliveryLocation: '',
  desiredTimeline: '',
  preferredContact: 'email',
  fileName: '',
})

const COUNTRIES = [
  'India',
  'United Arab Emirates',
  'Saudi Arabia',
  'Oman',
  'Qatar',
  'Mauritius',
  'South Africa',
  'Kenya',
  'Nigeria',
  'Australia',
  'Canada',
  'United Kingdom',
  'United States',
  'Other',
]

export function QuoteForm({ defaultProduct, defaultIndustry, compact = false }: QuoteFormProps) {
  const location = useLocation()
  const [form, setForm] = useState<QuoteState>(() => initialState(defaultProduct, defaultIndustry))
  const [showOptional, setShowOptional] = useState(!compact)
  const [submittedRef, setSubmittedRef] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const isExport = form.country !== 'India'

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setForm((prev) => ({ ...prev, fileName: file.name }))
    }
  }

  const validate = () => {
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.company.trim()) next.company = 'Please enter your company name.'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid work email.'
    }
    if (!form.phone.trim()) next.phone = 'Please provide a phone or WhatsApp number.'
    if (!form.productToPack.trim()) next.productToPack = 'Let us know what product needs to be packed.'
    if (!form.quantity.trim()) next.quantity = 'An approximate estimate is fine.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    const refCode = `KF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
    setSubmittedRef(refCode)
  }

  if (submittedRef) {
    const params = new URLSearchParams(location.search)
    return (
      <div className="rounded-2xl border border-[#D9DDE0] bg-white p-8 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)] sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E30016]/10 text-[#E30016]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-5 text-2xl font-bold text-[#161C23]">Enquiry captured — thank you, {form.name}.</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#4A5460]">
          Your packaging enquiry has been prepared for Kflex’s sales team with reference{' '}
          <span className="font-mono font-semibold text-[#161C23]">{submittedRef}</span>. All quotes are reviewed by
          our team based on your specifications.
        </p>

        <div className="mt-6 rounded-xl border border-[#D9DDE0] bg-[#F5F4F1] p-5 text-sm">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#56606C]">Company</span>
              <p className="font-medium text-[#161C23]">{form.company}</p>
            </div>
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#56606C]">Country</span>
              <p className="font-medium text-[#161C23]">{form.country}</p>
            </div>
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#56606C]">Product to Pack</span>
              <p className="font-medium text-[#161C23]">{form.productToPack}</p>
            </div>
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#56606C]">Packaging Type</span>
              <p className="font-medium capitalize text-[#161C23]">
                {form.packagingType === 'laminate-roll'
                  ? 'Laminate roll stock'
                  : form.packagingType === 'unsure'
                    ? 'Unsure — open to recommendation'
                    : 'Preformed pouch'}
              </p>
            </div>
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#56606C]">Source Page</span>
              <p className="font-mono text-xs text-[#4A5460]">
                {location.pathname}
                {params.toString() ? `?${params.toString()}` : ''}
              </p>
            </div>
            {form.fileName && (
              <div>
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#56606C]">Attached File</span>
                <p className="truncate font-medium text-[#161C23]">{form.fileName}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-900">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>
            <strong>Demo preview mode:</strong> Connect this form to Kflex’s approved CRM/email endpoint (
            {SITE.contactEmail}) before going live so submissions are routed and logged automatically.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null)
            setForm(initialState(defaultProduct, defaultIndustry))
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-md border border-[#D9DDE0] bg-white px-4 py-2.5 text-sm font-semibold text-[#161C23] transition-colors hover:bg-[#F5F4F1]"
        >
          <RotateCcw className="h-4 w-4" /> Submit another enquiry
        </button>
      </div>
    )
  }

  const inputClass = (field?: string) =>
    `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#161C23] placeholder:text-[#56606C]/75 transition-colors focus:border-[#E30016] focus:outline-none focus:ring-2 focus:ring-[#E30016]/15 ${
      field && errors[field] ? 'border-[#E30016]' : 'border-[#D9DDE0]'
    }`

  const labelClass = 'mb-1.5 block text-xs font-semibold text-[#161C23]'

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full min-w-0 max-w-full rounded-2xl border border-[#D9DDE0] bg-white p-5 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)] sm:p-8 lg:p-10"
    >
      <div className="mb-7">
        <h3 className="text-xl font-bold text-[#161C23] sm:text-2xl">Tell us about your packaging requirement</h3>
        <p className="mt-1.5 text-sm text-[#4A5460]">
          Not sure about material structures or exact specifications? Share your product details and our team can
          discuss suitable options.
        </p>
      </div>

      {/* Essential Fields */}
      <div className="grid min-w-0 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="q-name" className={labelClass}>
            Name <span className="text-[#E30016]">*</span>
          </label>
          <input
            id="q-name"
            type="text"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass('name')}
          />
          {errors.name && <p className="mt-1 text-xs text-[#E30016]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="q-company" className={labelClass}>
            Company name <span className="text-[#E30016]">*</span>
          </label>
          <input
            id="q-company"
            type="text"
            placeholder="Brand or company name"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className={inputClass('company')}
          />
          {errors.company && <p className="mt-1 text-xs text-[#E30016]">{errors.company}</p>}
        </div>

        <div>
          <label htmlFor="q-email" className={labelClass}>
            Work email <span className="text-[#E30016]">*</span>
          </label>
          <input
            id="q-email"
            type="email"
            placeholder="name@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClass('email')}
          />
          {errors.email && <p className="mt-1 text-xs text-[#E30016]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="q-phone" className={labelClass}>
            Phone / WhatsApp <span className="text-[#E30016]">*</span>
          </label>
          <input
            id="q-phone"
            type="tel"
            placeholder={isExport ? 'Country code & number' : '+91 ...'}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputClass('phone')}
          />
          {errors.phone && <p className="mt-1 text-xs text-[#E30016]">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="q-country" className={labelClass}>
            Country <span className="text-[#E30016]">*</span>
          </label>
          <select
            id="q-country"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            className={inputClass()}
          >
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="q-product" className={labelClass}>
            What product needs to be packed? <span className="text-[#E30016]">*</span>
          </label>
          <input
            id="q-product"
            type="text"
            placeholder="e.g., Namkeen, biscuits, spices, dry food"
            value={form.productToPack}
            onChange={(e) => setForm({ ...form, productToPack: e.target.value })}
            className={inputClass('productToPack')}
          />
          {errors.productToPack && <p className="mt-1 text-xs text-[#E30016]">{errors.productToPack}</p>}
        </div>
      </div>

      {/* Packaging Type Selector */}
      <div className="mt-5">
        <span className={labelClass}>
          Packaging type <span className="text-[#E30016]">*</span>
        </span>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {[
            { value: 'pouch', label: 'Preformed Pouch', desc: 'Stand-up, zipper, 5-side, centre-seal' },
            { value: 'laminate-roll', label: 'Laminate Roll Stock', desc: 'Printed film reels for filling lines' },
            { value: 'unsure', label: 'Not sure yet', desc: 'Discuss suitable options with our team' },
          ].map((opt) => {
            const active = form.packagingType === opt.value
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  setForm({ ...form, packagingType: opt.value as QuoteState['packagingType'] })
                }
                className={`rounded-lg border p-3.5 text-left transition-all ${
                  active
                    ? 'border-[#E30016] bg-[#E30016]/[0.04] ring-1 ring-[#E30016]'
                    : 'border-[#D9DDE0] bg-white hover:border-[#868789]'
                }`}
              >
                <p className={`text-sm font-semibold ${active ? 'text-[#E30016]' : 'text-[#161C23]'}`}>
                  {opt.label}
                </p>
                <p className="mt-0.5 text-[11.5px] leading-snug text-[#4A5460]">{opt.desc}</p>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-5 grid min-w-0 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="q-quantity" className={labelClass}>
            Approximate quantity <span className="text-[#E30016]">*</span>
          </label>
          <input
            id="q-quantity"
            type="text"
            placeholder="e.g., 500 kg roll stock or 25,000 pouches"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            className={inputClass('quantity')}
          />
          {errors.quantity && <p className="mt-1 text-xs text-[#E30016]">{errors.quantity}</p>}
        </div>

        {isExport ? (
          <div>
            <label htmlFor="q-contact-method" className={labelClass}>
              Preferred contact method (international enquiry)
            </label>
            <select
              id="q-contact-method"
              value={form.preferredContact}
              onChange={(e) =>
                setForm({ ...form, preferredContact: e.target.value as QuoteState['preferredContact'] })
              }
              className={inputClass()}
            >
              <option value="email">Email (recommended for time zones)</option>
              <option value="whatsapp">WhatsApp message</option>
              <option value="phone">Scheduled phone call</option>
            </select>
          </div>
        ) : (
          <div>
            <label htmlFor="q-delivery" className={labelClass}>
              Delivery city / state <span className="font-normal text-[#56606C]">(optional)</span>
            </label>
            <input
              id="q-delivery"
              type="text"
              placeholder="e.g., Indore, Mumbai, Ahmedabad"
              value={form.deliveryLocation}
              onChange={(e) => setForm({ ...form, deliveryLocation: e.target.value })}
              className={inputClass()}
            />
          </div>
        )}
      </div>

      <div className="mt-5">
        <label htmlFor="q-message" className={labelClass}>
          Message / notes
        </label>
        <textarea
          id="q-message"
          rows={3}
          placeholder="Tell us about your pack, filling setup, or any questions you have..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={inputClass()}
        />
      </div>

      {/* Collapsible Optional Technical Details */}
      <div className="mt-6 rounded-xl border border-[#D9DDE0] bg-[#F5F4F1]">
        <button
          type="button"
          onClick={() => setShowOptional((v) => !v)}
          className="flex w-full min-w-0 items-center justify-between gap-3 px-4 py-3.5 text-left"
        >
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#161C23]">Optional technical specifications</p>
            <p className="text-xs text-[#4A5460]">
              Skip if unknown — our team can discuss structure, dimensions, and finishes with you.
            </p>
          </div>
          {showOptional ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-[#4A5460]" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-[#4A5460]" />
          )}
        </button>

        {showOptional && (
          <div className="grid min-w-0 gap-4 border-t border-[#D9DDE0] p-4 sm:grid-cols-2">
            <div>
              <label htmlFor="q-size" className={labelClass}>
                Required size or fill weight
              </label>
              <input
                id="q-size"
                type="text"
                placeholder="e.g., 200 g, 150 × 220 mm"
                value={form.sizeOrWeight}
                onChange={(e) => setForm({ ...form, sizeOrWeight: e.target.value })}
                className={inputClass()}
              />
            </div>

            <div>
              <label htmlFor="q-structure" className={labelClass}>
                Material structure (if known)
              </label>
              <input
                id="q-structure"
                type="text"
                placeholder="e.g., PET / Met PET / PE or unsure"
                value={form.materialStructure}
                onChange={(e) => setForm({ ...form, materialStructure: e.target.value })}
                className={inputClass()}
              />
            </div>

            <div>
              <label htmlFor="q-printing" className={labelClass}>
                Printing requirements
              </label>
              <input
                id="q-printing"
                type="text"
                placeholder="e.g., 6-colour rotogravure, matte finish"
                value={form.printingReq}
                onChange={(e) => setForm({ ...form, printingReq: e.target.value })}
                className={inputClass()}
              />
            </div>

            <div>
              <label htmlFor="q-timeline" className={labelClass}>
                Desired timeline
              </label>
              <input
                id="q-timeline"
                type="text"
                placeholder="e.g., Exploratory, next quarter, urgent"
                value={form.desiredTimeline}
                onChange={(e) => setForm({ ...form, desiredTimeline: e.target.value })}
                className={inputClass()}
              />
            </div>

            <div className="min-w-0 sm:col-span-2">
              <label htmlFor="q-file" className={labelClass}>
                Artwork or specification file <span className="font-normal text-[#56606C]">(PDF, AI, CDR, PNG)</span>
              </label>
              <label
                htmlFor="q-file"
                className="flex w-full min-w-0 cursor-pointer items-center justify-between gap-3 rounded-lg border border-dashed border-[#C7CCD4] bg-white px-3.5 py-3 text-sm transition-colors hover:border-[#E30016] sm:px-4"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <FileUp className="h-4 w-4 shrink-0 text-[#E30016]" />
                  <span className="min-w-0 flex-1 truncate text-xs text-[#4A5460] sm:text-sm">
                    {form.fileName || 'Attach artwork or spec sheet (optional)'}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-[11px] font-medium uppercase text-[#161C23]">Browse</span>
              </label>
              <input id="q-file" type="file" onChange={handleFile} className="sr-only" />
            </div>
          </div>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#4A5460]">
          Quotes are reviewed personally by the Kflex team. No automated pricing commitments.
        </p>
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#E30016] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#B80012] active:scale-[0.98]"
        >
          Submit Enquiry <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  )
}

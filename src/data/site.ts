export const SITE = {
  brandName: 'Kflex',
  positioning: 'Precision packaging. Built around your product.',
  heroHeadline: 'Packaging that protects what matters.',
  heroSubheadline:
    'Custom printed laminates, roll stock and flexible pouches for food and FMCG brands—manufactured with attention to quality, consistency and your product’s requirements.',
  primaryCta: 'Request a Quote',
  secondaryCta: 'Explore Our Products',
  establishedYear: '2022',
  familyExperience: '30+ years',
  annualCapacity: '6,000+ MT',
  annualCapacityNumeric: 6000,
  annualCapacityFull: 'More than 6,000 MT per annum',
  country: 'India',
  // Confirmable business contact details (centralized for easy launch update with Harsh)
  contactEmail: 'sales@kflex.in',
  contactPhoneDisplay: 'Available upon enquiry confirmation',
  contactLocation: 'Plot No. J-47/49, Agro Park Phase-II, Kursi Road, UPSIDC Industrial Area, Barabanki, Uttar Pradesh – 225302, India',
  contactLocationShort: 'Barabanki, Uttar Pradesh, India',
  // Export development markets (strictly framed as open for discussion, NOT established hubs)
  exportDevelopmentMarkets: [
    'Middle East',
    'Africa',
    'Mauritius',
    'Australia',
    'Canada',
    'United Kingdom',
    'United States',
  ],
  brandColors: {
    red: '#E30016',
    gray: '#868789',
    dark: '#161C23',
  },
} as const

export interface CertificationItem {
  id: string
  name: string
  shortLabel: string
  category: string
  certificateNo: string
  scope: string
  registeredSite: string
  issuingBody: string
  issueOrRegLabel: string
  issueOrRegDate: string
  expiryLabel: string
  expiryDate: string
  surveillanceAudits?: string[]
  verificationUrl?: string
  imageUrl: string
  pdfUrl: string
  status: 'active' | 'renewal-pending'
  statusLabel: string
  description: string
}

// Exact certificate details transcribed from the four PDF certificates supplied for KFLEX.
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'iso-9001',
    name: 'ISO 9001:2015',
    shortLabel: 'ISO 9001:2015',
    category: 'Quality Management System',
    certificateNo: 'QMS/092020/19665',
    scope: 'Manufacturers of Flexible Packaging and Woven Sacks.',
    registeredSite:
      'Plot No. J-47/49, Agro Park Phase-II, Kursi Road, UPSIDC Industrial Area, Barabanki, Uttar Pradesh – 225302, India',
    issuingBody: 'International Standards Certification (ISC)',
    issueOrRegLabel: 'Issue Date',
    issueOrRegDate: '07 November 2023',
    expiryLabel: 'Expiry Date',
    expiryDate: '06 November 2026',
    verificationUrl: 'http://euroukals.org.uk/check-certified-org.php',
    imageUrl: '/certificates/iso-9001-2015.jpg',
    pdfUrl: '/certificates/iso-9001-2015.pdf',
    status: 'renewal-pending',
    statusLabel: 'Verify Renewal',
    description:
      'Quality management system supporting documented production workflows, consistency controls, and continual review.',
  },
  {
    id: 'iso-22000',
    name: 'ISO 22000:2018',
    shortLabel: 'ISO 22000:2018',
    category: 'Food Safety Management System',
    certificateNo: 'FSMS/092020/21459',
    scope: 'Manufacturers of Flexible Packaging and Woven Sacks.',
    registeredSite:
      'Plot No. J-47/49, Agro Park Phase-II, Kursi Road, UPSIDC Industrial Area, Barabanki, Uttar Pradesh – 225302, India',
    issuingBody: 'International Standards Certification (ISC)',
    issueOrRegLabel: 'Issue Date',
    issueOrRegDate: '20 February 2024',
    expiryLabel: 'Expiry Date',
    expiryDate: '19 February 2027',
    verificationUrl: 'http://euroukals.org.uk/check-certified-org.php',
    imageUrl: '/certificates/iso-22000-2018.jpg',
    pdfUrl: '/certificates/iso-22000-2018.pdf',
    status: 'active',
    statusLabel: 'Valid to Feb 2027',
    description:
      'Food safety management framework governing hygienic handling, hazard controls, and traceability across food-contact packaging manufacturing.',
  },
  {
    id: 'sedex-smeta',
    name: 'SEDEX / SMETA 4-Pillar',
    shortLabel: 'SEDEX / SMETA 4-Pillar',
    category: 'Ethical Trade & Social Compliance',
    certificateNo: 'ICI/4866303/24',
    scope: 'Manufacturers of Flexible Packaging and Woven Sacks.',
    registeredSite:
      'Plot No. J-47/49, Agro Park Phase-I, Kursi Road, UPSIDC Industrial Area, Barabanki, Uttar Pradesh – 225302, India',
    issuingBody: 'International Certification & Inspection UK Ltd. (ICI UK)',
    issueOrRegLabel: 'Initial Registration',
    issueOrRegDate: '15 June 2024',
    expiryLabel: 'Re-certification Due',
    expiryDate: '14 June 2027',
    surveillanceAudits: ['First Surveillance: 15 May 2025', 'Second Surveillance: 15 May 2026'],
    verificationUrl: 'https://www.ici-uk.co',
    imageUrl: '/certificates/sedex-smeta-4-pillar.jpg',
    pdfUrl: '/certificates/sedex-smeta-4-pillar.pdf',
    status: 'active',
    statusLabel: 'Valid to Jun 2027',
    description:
      'Four-pillar assessment covering labour standards, health and safety, environment, and business ethics across site operations.',
  },
  {
    id: 'brc-foods',
    name: 'BRCGS Global Standards-Foods',
    shortLabel: 'BRCGS Global Standards',
    category: 'Food & Packaging Standard Registration',
    certificateNo: 'ICI/1151384/26',
    scope: 'Manufacturer of Flexible Packaging Material.',
    registeredSite:
      'Plot No. J-47/49, Agro Park Phase-II, Kursi Road, UPSIDC Industrial Area, Barabanki, Uttar Pradesh – 225302, India',
    issuingBody: 'International Certification & Inspection UK Ltd. (ICI UK)',
    issueOrRegLabel: 'Initial Registration',
    issueOrRegDate: '19 November 2026',
    expiryLabel: 'Re-certification Due',
    expiryDate: '18 November 2029',
    surveillanceAudits: ['First Surveillance: 19 October 2027', 'Second Surveillance: 19 October 2028'],
    verificationUrl: 'https://www.ici-uk.com',
    imageUrl: '/certificates/brc-global-standards-foods.jpg',
    pdfUrl: '/certificates/brc-global-standards-foods.pdf',
    status: 'active',
    statusLabel: 'Valid to Nov 2029',
    description:
      'Registered management system compliance for manufacturing flexible packaging material aligned to food-sector quality benchmarks.',
  },
]

export const PRODUCT_TO_PACKAGING = [
  {
    product: 'Namkeen & Savoury Snacks',
    recommended: 'Printed flexible laminate or stand-up pouch',
    reason: 'Supports crisp graphic presentation and barrier protection tailored to product shelf needs.',
    href: '/industries/snacks-and-namkeen',
    productHref: '/products/stand-up-pouches',
  },
  {
    product: 'Biscuits & Bakery',
    recommended: 'Printed roll stock for automated packing lines',
    reason: 'Consistent film unwind and sealability aligned to horizontal flow-wrap or VFFS equipment.',
    href: '/industries/biscuits-and-bakery',
    productHref: '/products/roll-stock-packaging-films',
  },
  {
    product: 'Dry Food & Staples',
    recommended: 'Stand-up pouch or reclosable zipper pouch',
    reason: 'Self-standing shelf presence with optional press-to-close convenience for repeat consumer use.',
    href: '/industries/food-and-beverage',
    productHref: '/products/zipper-pouches',
  },
  {
    product: 'FMCG & Household Products',
    recommended: 'Custom printed laminate, five-side-seal or centre-seal pouch',
    reason: 'Configured around fill weight, handling requirements, and brand shelf architecture.',
    href: '/industries/fmcg-products',
    productHref: '/products/five-side-seal-pouches',
  },
  {
    product: 'Agriculture & Food Ingredients',
    recommended: 'Centre-seal pouch or custom laminated roll stock',
    reason: 'Engineered structures discussed against moisture, aroma, and distribution demands.',
    href: '/industries/agriculture-and-food-products',
    productHref: '/products/centre-seal-pouches',
  },
]

export const PROCESS_JOURNEY = [
  {
    step: '01',
    title: 'Share your requirement',
    description:
      'Tell us about your product, preferred format, approximate quantity, and any desired specifications.',
  },
  {
    step: '02',
    title: 'Discuss the right structure',
    description:
      'Our team reviews the application, filling method, and packaging requirements to discuss suitable options.',
  },
  {
    step: '03',
    title: 'Artwork & production planning',
    description:
      'Confirm dimensions, material structure, cylinder preparation, and approved artwork before scheduling.',
  },
  {
    step: '04',
    title: 'Manufacturing & dispatch',
    description:
      'Kflex manufactures, inspects, converts, and dispatches the approved order against agreed specifications.',
  },
]

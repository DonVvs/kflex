export interface ProductItem {
  slug: string
  index: string
  name: string
  shortName: string
  category: 'Film & Laminates' | 'Pouch Formats'
  image: string
  secondaryImages: { src: string; caption: string }[]
  summary: string
  typicalApplication: string
  heroLead: string
  formatBenefitTitle: string
  formatBenefitBody: string
  applications: string[]
  options: { label: string; value: string }[]
  relatedSlugs: string[]
  seoTitle: string
  seoDescription: string
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'printed-flexible-laminates',
    index: '01',
    name: 'Printed Flexible Laminates',
    shortName: 'Printed Laminates',
    category: 'Film & Laminates',
    image: '/images/prod-laminates.jpg',
    secondaryImages: [
      { src: '/images/mfg-rotogravure.jpg', caption: 'Rotogravure printing cylinder precision' },
      { src: '/images/mfg-lamination.jpg', caption: 'Solventless lamination bonding process' },
    ],
    summary:
      'Multi-layer printed laminated structures engineered to combine shelf appeal with product protection requirements.',
    typicalApplication: 'Snacks, namkeen, biscuits, dry food & FMCG packs',
    heroLead:
      'Custom multi-layer flexible laminates produced via rotogravure printing and solventless lamination—built around your product’s handling, print, and barrier requirements.',
    formatBenefitTitle: 'Why printed flexible laminates',
    formatBenefitBody:
      'Multi-layer lamination brings together distinct film substrates so brands can pair crisp visual presentation with functional protection suited to their specific product and filling process.',
    applications: [
      'Namkeen and savoury snacks',
      'Biscuits, wafers, and bakery products',
      'Dry food mixes and spices',
      'Tea, coffee, and beverage powders',
      'FMCG and personal-care refills',
      'Agricultural and dry food ingredients',
    ],
    options: [
      { label: 'Material structures', value: 'Configured to product & barrier needs (confirmed during technical review)' },
      { label: 'Printing process', value: 'Rotogravure printing' },
      { label: 'Lamination process', value: 'Solventless lamination' },
      { label: 'Finish options', value: 'Discuss gloss, matte, or tactile finish suitability with our team' },
      { label: 'Supply format', value: 'Supplied as laminated rolls or converted into custom pouches' },
      { label: 'Barrier requirements', value: 'Assessed based on shelf-life expectations and product sensitivity' },
    ],
    relatedSlugs: ['roll-stock-packaging-films', 'stand-up-pouches', 'centre-seal-pouches'],
    seoTitle: 'Printed Flexible Laminates | Kflex Flexible Packaging',
    seoDescription:
      'Custom printed flexible laminates manufactured using rotogravure printing and solventless lamination for food, snacks, bakery, and FMCG brands.',
  },
  {
    slug: 'roll-stock-packaging-films',
    index: '02',
    name: 'Roll Stock and Packaging Films',
    shortName: 'Roll Stock & Films',
    category: 'Film & Laminates',
    image: '/images/prod-rollstock.jpg',
    secondaryImages: [
      { src: '/images/mfg-slitting.jpg', caption: 'Precision slitting and tension-controlled rewinding' },
      { src: '/images/prod-laminates.jpg', caption: 'Multi-layer laminated film structure detail' },
    ],
    summary:
      'Slit-to-width printed and laminated packaging reels built for consistent feeding on automated packing lines.',
    typicalApplication: 'Automated VFFS, HFFS & flow-wrap lines',
    heroLead:
      'Precision-slit laminated packaging film reels engineered to support smooth unwinding, accurate registration, and reliable sealing across automated form-fill-seal equipment.',
    formatBenefitTitle: 'Why roll stock packaging films',
    formatBenefitBody:
      'Roll stock gives brands operating automated filling machinery direct control over packing speed and pack lengths while maintaining crisp, repeatable print registration across the production run.',
    applications: [
      'Snack and namkeen pillow packs',
      'Biscuit and confectionery flow-wraps',
      'Powdered beverages and sachets',
      'Pulses, grains, and dry staples',
      'Fast-moving consumer goods lines',
    ],
    options: [
      { label: 'Reel width & OD', value: 'Slit to customer machine specifications (confirmed at order)' },
      { label: 'Core specifications', value: 'Matched to packing line unwind shafts' },
      { label: 'Print orientation', value: 'Aligned to photo-eye mark & machine feed direction' },
      { label: 'Material structures', value: 'Multi-layer structures tailored to sealing and barrier needs' },
      { label: 'Finish options', value: 'Discussed per artwork and surface handling requirements' },
      { label: 'Slitting & inspection', value: 'In-process inspection and precision edge trimming' },
    ],
    relatedSlugs: ['printed-flexible-laminates', 'centre-seal-pouches', 'stand-up-pouches'],
    seoTitle: 'Roll Stock and Packaging Films | Kflex Flexible Packaging',
    seoDescription:
      'Precision-slit printed laminated roll stock and flexible packaging films for automated food, snack, biscuit, and FMCG packing lines.',
  },
  {
    slug: 'stand-up-pouches',
    index: '03',
    name: 'Stand-Up Pouches',
    shortName: 'Stand-Up Pouches',
    category: 'Pouch Formats',
    image: '/images/prod-standup.jpg',
    secondaryImages: [
      { src: '/images/prod-zipper.jpg', caption: 'Optional reclosable zipper closure configuration' },
      { src: '/images/mfg-pouching.jpg', caption: 'Automated pouch conversion and heat-seal control' },
    ],
    summary:
      'Self-standing gusseted pouches designed to present products cleanly upright on retail shelves.',
    typicalApplication: 'Namkeen, dry foods, snacks & FMCG retail packs',
    heroLead:
      'Flexible packaging designed to stand out on the shelf and support a range of product applications—combining a self-standing bottom gusset with crisp custom print.',
    formatBenefitTitle: 'Why stand-up pouches',
    formatBenefitBody:
      'A stand-up format gives the pack a self-standing base for strong shelf presentation while offering generous front and back surface area for clear product branding and regulatory information.',
    applications: [
      'Namkeen and roasted snacks',
      'Dry fruits, nuts, and mixes',
      'Food powders and condiments',
      'Granular and dry FMCG goods',
      'Agricultural and specialty food products',
    ],
    options: [
      { label: 'Material structures', value: 'Selected around product weight and barrier needs (confirmed with team)' },
      { label: 'Size range', value: 'Custom dimensions based on target fill weight and density' },
      { label: 'Print options', value: 'Custom rotogravure printed artwork' },
      { label: 'Finish options', value: 'Confirm available gloss/matte finishes during quotation' },
      { label: 'Closures & features', value: 'Optional zipper closure, tear notch, or hang-hole discussion' },
      { label: 'Barrier requirements', value: 'Reviewed per product aroma, moisture, and light sensitivity' },
    ],
    relatedSlugs: ['zipper-pouches', 'printed-flexible-laminates', 'five-side-seal-pouches'],
    seoTitle: 'Custom Printed Stand-Up Pouches | Kflex Flexible Packaging',
    seoDescription:
      'Custom printed stand-up flexible pouches with self-standing bottom gussets for snacks, namkeen, dry foods, and FMCG brands.',
  },
  {
    slug: 'zipper-pouches',
    index: '04',
    name: 'Zipper Pouches',
    shortName: 'Zipper Pouches',
    category: 'Pouch Formats',
    image: '/images/prod-zipper.jpg',
    secondaryImages: [
      { src: '/images/prod-standup.jpg', caption: 'Stand-up profile with balanced gusset stability' },
      { src: '/images/mfg-inspection.jpg', caption: 'Seal alignment and closure verification checks' },
    ],
    summary:
      'Reclosable flexible pouches designed for multi-serve products where convenient repeat opening matters.',
    typicalApplication: 'Multi-serve snacks, dry foods, spices & FMCG',
    heroLead:
      'Reclosable flexible pouches integrating press-to-close zipper tracks with custom laminated films—helping multi-serve products stay convenient to store after opening.',
    formatBenefitTitle: 'Why zipper pouches',
    formatBenefitBody:
      'Adding a reclosable zipper allows end consumers to open and reseal the pack across multiple uses, improving everyday convenience for dry, granular, and snack products.',
    applications: [
      'Family-pack snacks and namkeen',
      'Dry fruits, seeds, and cereals',
      'Tea, coffee, and powdered mixes',
      'Spices and pantry staples',
      'Household and dry FMCG refills',
    ],
    options: [
      { label: 'Closure type', value: 'Press-to-close zipper track (verify specific profile with Kflex)' },
      { label: 'Pouch base format', value: 'Stand-up gusseted or flat pouch configurations' },
      { label: 'Material structures', value: 'Multi-layer laminates matched to product protection needs' },
      { label: 'Size range', value: 'Tailored to multi-serve fill weight and scoop access' },
      { label: 'Print & finish', value: 'Custom rotogravure print; discuss finish availability' },
      { label: 'Tear notch', value: 'Easy-open notch positioning above zipper line' },
    ],
    relatedSlugs: ['stand-up-pouches', 'five-side-seal-pouches', 'printed-flexible-laminates'],
    seoTitle: 'Printed Zipper Pouches | Kflex Flexible Packaging',
    seoDescription:
      'Reclosable custom printed zipper pouches for multi-serve snacks, dry food, spices, and FMCG brands—manufactured by Kflex.',
  },
  {
    slug: 'five-side-seal-pouches',
    index: '05',
    name: 'Five-Side-Seal Pouches',
    shortName: 'Five-Side-Seal',
    category: 'Pouch Formats',
    image: '/images/prod-five-side-seal.jpg',
    secondaryImages: [
      { src: '/images/prod-standup.jpg', caption: 'Alternative gusseted stand-up structure comparison' },
      { src: '/images/mfg-pouching.jpg', caption: 'Controlled corner gusset forming & sealing' },
    ],
    summary:
      'Both-side-gusseted flexible pouches with inward pleated side folds, crisp seal edges, and compact shelf geometry.',
    typicalApplication: 'Tea, coffee, dry foods, bakery, grains & FMCG packs',
    heroLead:
      'Five-side-seal (both-side-gusseted) flexible pouches engineered with inward-folded accordion side gussets and clean heat seals—giving dry goods, powders, and staples efficient retail shelf presence.',
    formatBenefitTitle: 'Why five-side-seal pouches',
    formatBenefitBody:
      'By folding both side gussets cleanly inward, five-side-seal pouches ship flat before filling and expand outward into a tidy, upright columnar shape with printable front, back, and side-gusset panels.',
    applications: [
      'Specialty dry foods and grains',
      'Confectionery and bakery assortments',
      'Higher-weight food and FMCG items',
      'Powdered beverages and nutrition packs',
      'Agricultural and dry retail products',
    ],
    options: [
      { label: 'Geometry & panels', value: 'Both-side pleated accordion gussets with front, back, and side printable panels' },
      { label: 'Material structures', value: 'Assessed around fill weight and puncture resistance needs' },
      { label: 'Size range', value: 'Custom dimensions confirmed during project scoping' },
      { label: 'Print options', value: 'Rotogravure printing across coordinated panels' },
      { label: 'Closures', value: 'Discuss zipper or other closure compatibility with our team' },
      { label: 'Finish options', value: 'Confirmed based on artwork and laminate specification' },
    ],
    relatedSlugs: ['stand-up-pouches', 'zipper-pouches', 'printed-flexible-laminates'],
    seoTitle: 'Five-Side-Seal Pouches | Kflex Flexible Packaging',
    seoDescription:
      'Both-side-gusseted five-side-seal flexible pouches for tea, coffee, dry food, grains, bakery, and FMCG brands—manufactured by Kflex.',
  },
  {
    slug: 'centre-seal-pouches',
    index: '06',
    name: 'Centre-Seal Pouches',
    shortName: 'Centre-Seal Pouches',
    category: 'Pouch Formats',
    image: '/images/prod-centre-seal.jpg',
    secondaryImages: [
      { src: '/images/prod-rollstock.jpg', caption: 'Roll stock compatible for high-volume filling' },
      { src: '/images/mfg-inspection.jpg', caption: 'Fin-seal strength and alignment inspection' },
    ],
    summary:
      'Versatile rear-fin-seal pouches widely used across food, snacks, grains, and everyday FMCG formats.',
    typicalApplication: 'Snacks, staples, powders, agriculture & FMCG',
    heroLead:
      'Reliable centre-seal (fin-seal) pouches featuring a longitudinal rear seal and clean top/bottom heat seals—suited to a wide range of dry food, snack, and everyday consumer goods.',
    formatBenefitTitle: 'Why centre-seal pouches',
    formatBenefitBody:
      'Centre-seal pouches provide a clean, uninterrupted front display panel with a straightforward filling geometry, making them one of the most versatile formats in everyday food and FMCG packaging.',
    applications: [
      'Snacks, chips, and traditional namkeen',
      'Spices, masalas, and food powders',
      'Grains, pulses, and flour packs',
      'Sugar, salt, and dry pantry staples',
      'Seeds and agricultural food products',
    ],
    options: [
      { label: 'Seal style', value: 'Rear vertical centre (fin) seal with top/bottom heat seals' },
      { label: 'Material structures', value: 'Configured to product weight, shelf, and barrier requirements' },
      { label: 'Size range', value: 'Small single-serve through larger retail pack sizes' },
      { label: 'Print options', value: 'Custom rotogravure printing' },
      { label: 'Gusset options', value: 'Flat or side-gusseted variations subject to confirmation' },
      { label: 'Supply format', value: 'Supplied as preformed pouches or matching roll stock' },
    ],
    relatedSlugs: ['roll-stock-packaging-films', 'printed-flexible-laminates', 'stand-up-pouches'],
    seoTitle: 'Centre-Seal Packaging Pouches | Kflex Flexible Packaging',
    seoDescription:
      'Custom printed centre-seal (fin-seal) flexible pouches for snacks, spices, grains, dry foods, and FMCG brands.',
  },
]

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}

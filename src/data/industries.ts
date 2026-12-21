export interface IndustryItem {
  slug: string
  index: string
  name: string
  shortName: string
  image: string
  summary: string
  heroLead: string
  challenges: { title: string; detail: string }[]
  recommendedProductSlugs: string[]
  exampleApplications: string[]
  seoTitle: string
  seoDescription: string
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'snacks-and-namkeen',
    index: '01',
    name: 'Snacks and Namkeen',
    shortName: 'Snacks & Namkeen',
    image: '/images/prod-standup.jpg',
    summary:
      'Printed laminates, roll stock, and pouch formats supporting crisp branding and product protection needs for savoury snacks.',
    heroLead:
      'From regional namkeen favourites to national snack lines, Kflex works with brands to develop printed laminates and pouches aligned to packing speed, visual shelf appeal, and product handling.',
    challenges: [
      {
        title: 'Shelf visibility in crowded aisles',
        detail:
          'Rotogravure printing supports consistent brand colours and sharp graphics across repeat production runs.',
      },
      {
        title: 'Product-appropriate barrier selection',
        detail:
          'We discuss multi-layer structures based on oil, moisture, and crispness sensitivity—confirmed during technical review.',
      },
      {
        title: 'Format flexibility across pack sizes',
        detail:
          'Single-serve pillow packs via roll stock alongside family-size stand-up and reclosable zipper pouches.',
      },
    ],
    recommendedProductSlugs: ['printed-flexible-laminates', 'roll-stock-packaging-films', 'stand-up-pouches', 'zipper-pouches'],
    exampleApplications: ['Namkeen mixtures', 'Extruded snacks', 'Chips & crisps', 'Roasted nuts & seeds', 'Trail mixes'],
    seoTitle: 'Namkeen & Snack Packaging Manufacturer | Kflex',
    seoDescription:
      'Custom printed namkeen pouches, snack packaging rolls, and flexible laminates engineered for Indian and international food brands.',
  },
  {
    slug: 'biscuits-and-bakery',
    index: '02',
    name: 'Biscuits and Bakery',
    shortName: 'Biscuits & Bakery',
    image: '/images/prod-rollstock.jpg',
    summary:
      'Precision-slit printed roll stock and laminate structures tailored for flow-wrap and bakery packaging requirements.',
    heroLead:
      'Bakery and biscuit packaging relies on dependable machinability and clean print presentation. Kflex develops flexible laminates and roll stock suited to automated wrapping lines.',
    challenges: [
      {
        title: 'Consistent machine runnability',
        detail:
          'Controlled slitting and tension-managed rewinding support steady feeding on high-speed horizontal flow-wrap equipment.',
      },
      {
        title: 'Clean seal integrity',
        detail:
          'Sealant layers are discussed with your team to match line temperatures, dwell times, and product protection goals.',
      },
      {
        title: 'Multi-pack and retail presentation',
        detail:
          'Options spanning individual printed wrappers, outer multi-pack laminates, and upright cookie pouches.',
      },
    ],
    recommendedProductSlugs: ['roll-stock-packaging-films', 'printed-flexible-laminates', 'centre-seal-pouches'],
    exampleApplications: ['Biscuits & cookies', 'Rusks & toast', 'Wafers', 'Bakery mixes', 'Dry confectionery'],
    seoTitle: 'Biscuit & Bakery Wrapper Packaging | Kflex',
    seoDescription:
      'Printed roll stock, biscuit wrapper laminates, and flexible bakery packaging films manufactured with precision slitting and rotogravure print.',
  },
  {
    slug: 'food-and-beverage',
    index: '03',
    name: 'Food and Beverage',
    shortName: 'Food & Beverage',
    image: '/images/prod-zipper.jpg',
    summary:
      'Flexible laminates and convenient pouch formats for dry foods, powders, beverage mixes, spices, and pantry goods.',
    heroLead:
      'Flexible food packaging must balance reliable containment, clear nutritional labelling, and practical consumer usability. Kflex partners with food brands to evaluate formats suited to each product.',
    challenges: [
      {
        title: 'Multi-serve consumer convenience',
        detail:
          'Stand-up and zipper pouches help brands offer neat upright storage and practical reclosing after first opening.',
      },
      {
        title: 'Aroma and moisture considerations',
        detail:
          'Material structures are reviewed against specific dry food, spice, or beverage powder requirements before production.',
      },
      {
        title: 'Clarity of print & pack detail',
        detail:
          'Crisp text legibility for ingredients, batch zones, and brand architecture across every printed panel.',
      },
    ],
    recommendedProductSlugs: ['stand-up-pouches', 'zipper-pouches', 'five-side-seal-pouches', 'printed-flexible-laminates'],
    exampleApplications: ['Tea & coffee packs', 'Drink & milk powders', 'Spices & masalas', 'Ready-to-mix dry foods', 'Dried fruits'],
    seoTitle: 'Flexible Food & Beverage Packaging | Kflex',
    seoDescription:
      'Custom flexible food packaging—stand-up pouches, zipper pouches, laminates, and roll stock built around dry food and beverage products.',
  },
  {
    slug: 'fmcg-products',
    index: '04',
    name: 'FMCG Products',
    shortName: 'FMCG Products',
    image: '/images/prod-five-side-seal.jpg',
    summary:
      'Durable, custom-printed pouches and roll stock built for fast-moving consumer products and everyday retail shelves.',
    heroLead:
      'Fast-moving consumer brands demand repeatable colour consistency, dependable supply coordination, and flexible format options across SKUs. Kflex manufactures laminates and pouches tailored to your range.',
    challenges: [
      {
        title: 'Brand consistency across SKUs',
        detail:
          'Standardised rotogravure cylinder workflows help keep brand elements aligned across variants and pack weights.',
      },
      {
        title: 'Handling & distribution robustness',
        detail:
          'Laminate structures are evaluated against product density, puncture risk, and carton/transit handling.',
      },
      {
        title: 'Efficient format selection',
        detail:
          'Whether centre-seal sachets, stand-up refill packs, or structured five-side-seal formats, we review options with you.',
      },
    ],
    recommendedProductSlugs: ['five-side-seal-pouches', 'centre-seal-pouches', 'printed-flexible-laminates', 'stand-up-pouches'],
    exampleApplications: ['Detergent & home-care refills', 'Everyday consumer goods', 'Personal-care sachets', 'Dry household items', 'Multi-SKU retail ranges'],
    seoTitle: 'Custom FMCG Flexible Packaging | Kflex',
    seoDescription:
      'Custom printed FMCG pouches, five-side-seal packs, and flexible laminates designed for reliable shelf presence and distribution.',
  },
  {
    slug: 'agriculture-and-food-products',
    index: '05',
    name: 'Agriculture and Food Products',
    shortName: 'Agriculture & Food',
    image: '/images/prod-centre-seal.jpg',
    summary:
      'Functional laminated pouches and roll stock for grains, pulses, seeds, flours, and agricultural food commodities.',
    heroLead:
      'Agricultural and staple food brands require dependable flexible structures that accommodate varied fill weights while maintaining clean retail presentation across domestic supply chains.',
    challenges: [
      {
        title: 'Weight and strength alignment',
        detail:
          'We discuss appropriate laminate thicknesses and seal designs matched to granular or heavier fill weights.',
      },
      {
        title: 'Clean product presentation',
        detail:
          'Printed centre-seal, stand-up, and five-side-seal formats elevate staples beyond plain commodity bags.',
      },
      {
        title: 'Structured enquiry & scoping',
        detail:
          'Share your crop, seed, or staple specification and target pack size—our team will review suitable packaging formats.',
      },
    ],
    recommendedProductSlugs: ['centre-seal-pouches', 'five-side-seal-pouches', 'roll-stock-packaging-films', 'stand-up-pouches'],
    exampleApplications: ['Grains & rice', 'Pulses & lentils', 'Flours & meals', 'Seeds & dry agri inputs', 'Specialty dry commodities'],
    seoTitle: 'Agriculture & Staple Food Packaging | Kflex',
    seoDescription:
      'Flexible laminated pouches and roll stock for grains, pulses, seeds, flours, and agricultural food products—manufactured by Kflex.',
  },
]

export function getIndustryBySlug(slug: string): IndustryItem | undefined {
  return INDUSTRIES.find((i) => i.slug === slug)
}

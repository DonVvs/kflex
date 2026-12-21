export interface ManufacturingStage {
  id: string
  step: string
  title: string
  shortTitle: string
  image: string
  summary: string
  details: string[]
  checkpoints: string
}

export const MANUFACTURING_STAGES: ManufacturingStage[] = [
  {
    id: 'rotogravure-printing',
    step: '01',
    title: 'Rotogravure Printing',
    shortTitle: 'Print',
    image: '/images/mfg-rotogravure.jpg',
    summary:
      'Precision cylinder-based printing engineered for sharp text, repeatable colour alignment, and consistent runs across food and FMCG artworks.',
    details: [
      'Engraved cylinders tuned to approved artwork separations and colour targets.',
      'Structured registration control for fine typography, nutritional panels, and brand graphics.',
      'Compatible with transparent, opaque, and metallised base films as specified.',
    ],
    checkpoints: 'Colour proof review, registration alignment, and surface visual check prior to lamination.',
  },
  {
    id: 'solventless-lamination',
    step: '02',
    title: 'Solventless Lamination',
    shortTitle: 'Laminate',
    image: '/images/mfg-lamination.jpg',
    summary:
      'Combining multi-layer substrates using solvent-free adhesives to build functional flexible structures without solvent-based drying emissions.',
    details: [
      'Bonds printed outer layers with barrier or sealant films according to product requirements.',
      'Eliminates residual solvent carrier concerns associated with traditional solvent-based bonding.',
      'Controlled tension and curing discipline supporting flat, reliable laminated webs.',
    ],
    checkpoints: 'Bond strength observation, substrate alignment, and curing schedule verification.',
  },
  {
    id: 'slitting',
    step: '03',
    title: 'Slitting',
    shortTitle: 'Slit',
    image: '/images/mfg-slitting.jpg',
    summary:
      'Converting jumbo laminated reels into accurately trimmed roll widths wound to match automated packing machinery or pouch lines.',
    details: [
      'Clean razor/shear trimming aligned to customer reel width and photo-eye tolerances.',
      'Consistent rewind tension to help prevent telescoping or web distortion during transport.',
      'Prepared to agreed core dimensions and winding direction specifications.',
    ],
    checkpoints: 'Reel width measurement, winding tension check, and edge cleanliness verification.',
  },
  {
    id: 'inspection',
    step: '04',
    title: 'Inspection',
    shortTitle: 'Inspect',
    image: '/images/mfg-inspection.jpg',
    summary:
      'In-process and pre-dispatch checks focused on catching print, lamination, dimensional, and visual deviations against agreed specifications.',
    details: [
      'Structured checks conducted across production stages rather than solely at dispatch.',
      'Visual verification of artwork clarity, web cleanliness, and surface finish consistency.',
      'Documentation aligned with internal quality management workflows and order specs.',
    ],
    checkpoints: 'Sample verification against approved artwork, dimension checks, and seal inspection where converted.',
  },
  {
    id: 'pouching',
    step: '05',
    title: 'Pouching',
    shortTitle: 'Convert',
    image: '/images/mfg-pouching.jpg',
    summary:
      'Converting finished laminates into stand-up, zipper, five-side-seal, and centre-seal pouches ready for customer filling.',
    details: [
      'Heat-seal temperature, dwell, and pressure managed for uniform gusset and edge seals.',
      'Accurate integration of tear notches and optional press-to-close zipper profiles.',
      'Neat counting, boxing, and protective packing suited for transit and line handling.',
    ],
    checkpoints: 'Pouch dimension verification, visual seal inspection, and carton labelling before dispatch.',
  },
]

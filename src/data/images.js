/**
 * ALL IMAGES IN ONE PLACE
 * ----------------------------------------------------------------------------
 * These are Unsplash placeholders. To swap one, replace `src` with your own URL
 * (or a file in /public, e.g. '/images/towels.jpg') and update the `alt` text.
 * Unsplash URLs are resized + converted to WebP/AVIF automatically (src/lib/img.js).
 *
 * TODO: replace with Fair Trade's own photography of partner mills, the QC team
 *       and the wash test lab when available.
 */
const unsplash = (id) => `https://images.unsplash.com/photo-${id}`

export const images = {
  // Hero stack
  heroBlankets: {
    src: unsplash('1600369672770-985fd30004eb'),
    alt: 'A stack of folded woven throws and knitted blankets in natural tones',
  },
  heroPillows: {
    src: unsplash('1616627561950-9f746e330187'),
    alt: 'Striped cotton pillowcases and a rust coloured linen cushion on a bed',
  },
  heroLinen: {
    src: unsplash('1528458909336-e7a0adfed0a5'),
    alt: 'Close up of natural linen fabric showing the weave',
  },

  // Collection
  bedLinen: {
    src: unsplash('1522771739844-6a9f6d5f14af'),
    alt: 'A made bed with white sheets, patterned cushions and a bedside lamp',
  },
  bathLinen: {
    src: unsplash('1639298109207-5a9ccc254481'),
    alt: 'Two folded terry towels in burgundy and teal',
  },
  kitchenLinen: {
    // TODO: swap for a tea towel / table linen photo
    src: unsplash('1556911220-bff31c812dba'),
    alt: 'A bright home kitchen with cookware on the stove',
  },
  apparel: {
    src: unsplash('1489987707025-afc232f7ea0f'),
    alt: 'Plain T-shirts in red, black, white and mustard hanging on a rail',
  },
  leatherGoods: {
    src: unsplash('1627123424574-724758594e93'),
    alt: 'A worn brown leather wallet',
  },
  fabrics: {
    src: unsplash('1604176354204-9268737828e4'),
    alt: 'A stack of folded denim fabrics in different washes',
  },
  institutional: {
    src: unsplash('1631049307264-da0ec9d70304'),
    alt: 'A hotel room bed made up with crisp white linen',
  },

  // Services
  sourcing: {
    src: unsplash('1600166898405-da9535204843'),
    alt: 'Rolls of patterned woven fabric laid out on the floor',
  },
  costing: {
    src: unsplash('1602810318383-e386cc2a3ccf'),
    alt: 'Folded dress shirts in white, grey and burgundy on a wooden table',
  },
  development: {
    src: unsplash('1620799140408-edc6dcb6d633'),
    alt: 'A white sample sweatshirt laid flat for product development review',
  },
  merchandising: {
    src: unsplash('1612423284934-2850a4ea6b0f'),
    alt: 'A rail of patterned garments in warm tones',
  },
  qualityControl: {
    src: unsplash('1558171813-4c088753af8f'),
    alt: 'A pale blue shirt laid over an ironing board for checking',
  },
  washLab: {
    src: unsplash('1604335399105-a0c585fd81a1'),
    alt: 'A row of industrial washing machines',
  },

  // Process
  fiber: {
    src: unsplash('1528458909336-e7a0adfed0a5'),
    alt: 'Natural fibre texture close up',
  },
  spinning: {
    src: unsplash('1584992236310-6edddc08acff'),
    alt: 'Balls of yarn in blue, grey, cream and mustard',
  },
  weaving: {
    src: unsplash('1601379327928-bedfaf9da2d0'),
    alt: 'A stack of knitted fabrics in soft neutral colours',
  },
  dyeing: {
    src: unsplash('1601924994987-69e26d50dc26'),
    alt: 'Brightly dyed garments hanging on a rail',
  },
  stitching: {
    src: unsplash('1558769132-cb1aea458c5e'),
    alt: 'Finished garments in linen and knit hanging in a workshop',
  },
  inspection: {
    src: unsplash('1529720317453-c8da503f2051'),
    alt: 'Finished black T-shirts on hangers ready for inspection',
  },
  shipping: {
    src: unsplash('1565793298595-6a879b1d9492'),
    alt: 'Aerial view of freight trucks lined up at a logistics yard',
  },

  // Quality + Ethics
  inspectionTable: {
    src: unsplash('1517677208171-0bc6725a3e60'),
    alt: 'Hands holding a stack of folded knitwear to check the finish',
  },
  ethics: {
    src: unsplash('1594040226829-7f251ab46d80'),
    alt: 'Hands laying out handwoven rugs with bold geometric patterns',
  },
}

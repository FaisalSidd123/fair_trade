import { images } from './images'

/**
 * Product categories shown in "(03) The Collection" and in the quote form dropdown.
 * `specs` rows render as a mono spec list on each swatch card.
 */
export const products = [
  {
    id: 'bed-linen',
    tag: 'Cat. 01 — Home',
    title: 'Bed Linen',
    description:
      'Flat and fitted sheets, pillow covers, quilt covers, comforter sets and bed in a bag, including jersey and terry fitted sheets.',
    specs: [
      ['Make', 'Woven · Jersey · Terry'],
      ['Finishes', 'Dyed · Rotary · Reactive · Panel · Digital print'],
    ],
    image: images.bedLinen,
  },
  {
    id: 'bath-linen',
    tag: 'Cat. 02 — Bath',
    title: 'Bath Linen',
    description: 'Terry towels, bath robes and beach towels, in velour reactive print and yarn dyed jacquard.',
    specs: [
      ['Weaving', 'Air jet · Shuttleless'],
      ['Finishes', 'Velour reactive print · Yarn dyed jacquard'],
    ],
    image: images.bathLinen,
  },
  {
    id: 'kitchen-linen',
    tag: 'Cat. 03 — Kitchen',
    title: 'Kitchen Linen',
    description: 'Tea towels, aprons, oven mitts and table linen for retail and hospitality ranges.',
    specs: [
      ['Range', 'Tea towels · Aprons · Oven mitts'],
      ['Table', 'Cloths · Napkins · Runners'],
    ],
    image: images.kitchenLinen,
  },
  {
    id: 'apparel',
    tag: 'Cat. 04 — Apparel',
    title: 'Apparel',
    description: "T-shirts, polos, fleece hoodies, sweatshirts, boxer shorts and children's wear.",
    specs: [
      ['Range', 'Tees · Polos · Hoodies · Sweats'],
      ['Fabrics', 'Jersey · Pique · Fleece'],
    ],
    image: images.apparel,
  },
  {
    id: 'leather-goods',
    tag: 'Cat. 05 — Leather',
    title: 'Leather Goods',
    description: 'Bags, wallets, belts and accessories, developed and made to your specification.',
    specs: [
      ['Range', 'Bags · Wallets · Belts'],
      ['Also', 'Small leather accessories'],
    ],
    image: images.leatherGoods,
  },
  {
    id: 'fabrics',
    tag: 'Cat. 06 — Fabrics',
    title: 'Fabrics',
    description: 'Greige and finished fabrics, printed and dyed to order.',
    specs: [
      ['State', 'Greige · Finished'],
      ['Finishes', 'Printed · Dyed to order'],
    ],
    image: images.fabrics,
  },
  {
    id: 'institutional',
    tag: 'Cat. 07 — Institutional',
    title: 'Institutional & Promotional',
    description: 'Hotel and hospital linen, bar mops, and branded towels and garments.',
    specs: [
      ['Sectors', 'Hospitality · Healthcare · Promotional'],
      ['Range', 'Linen · Bar mops · Branded towels'],
    ],
    image: images.institutional,
  },
]

import { images } from './images'

/** "(05) From fiber to finished" timeline steps, in order. */
export const processSteps = [
  {
    id: 'fiber',
    title: 'Fiber',
    text: 'Cotton and blends chosen for the hand feel, strength and price your product needs.',
    image: images.fiber,
  },
  {
    id: 'spinning',
    title: 'Spinning',
    text: 'Yarn counts and twist matched to the construction, checked for evenness.',
    image: images.spinning,
  },
  {
    id: 'weaving',
    title: 'Weaving / Knitting',
    text: 'Woven on air jet and shuttleless looms, or knitted, depending on the product.',
    image: images.weaving,
  },
  {
    id: 'dyeing',
    title: 'Dyeing & Printing',
    text: 'Lab dips and strike offs approved before bulk, so color matches what you signed off.',
    image: images.dyeing,
  },
  {
    id: 'stitching',
    title: 'Cutting & Stitching',
    text: 'Patterns, cutting and stitching followed line by line by our merchandisers.',
    image: images.stitching,
  },
  {
    id: 'inspection',
    title: 'Inspection & Testing',
    text: 'Inline and final inspections, plus wash and fastness tests in our own lab.',
    image: images.inspection,
  },
  {
    id: 'shipping',
    title: 'Packing & Shipping',
    text: 'Packed to your specs, documented and booked to arrive on schedule.',
    image: images.shipping,
  },
]

export const processEnd = 'Delivered on time, as approved.'

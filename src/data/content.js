/**
 * SITE COPY
 * ----------------------------------------------------------------------------
 * Every line of text on the page that is not a product, service, process step
 * or testimonial lives here. Markup:  *word* = italic emphasis,  \n = line break.
 *
 * Search this file for "TODO" to find placeholders the client must fill in.
 */
import { images } from './images'

export const brand = {
  name: 'Fair Trade',
  positioning: 'Your office on the ground in Pakistan.',
  tagline: 'From fiber to finished.',
  city: 'Karachi',
  founded: '20XX', // TODO: year founded
}

/** Contact details, reused by the nav menu, contact section and footer. */
export const contactDetails = {
  // TODO: real address, phone, email and WhatsApp number
  address: ['Office XX, Building Name', 'Street / Road, Area', 'Karachi, Pakistan'],
  phone: '+92 XX XXXX XXXX',
  phoneHref: 'tel:+920000000000',
  email: 'hello@yourdomain.com',
  whatsappLabel: 'Chat on WhatsApp',
  whatsappHref: 'https://wa.me/920000000000',
  hours: 'Mon to Sat, 9:00 to 18:00 PKT',
}

export const nav = {
  links: [
    { label: 'Collection', href: '#collection' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Quality', href: '#quality' },
    { label: 'Ethics', href: '#ethics' },
    { label: 'Contact', href: '#contact' },
  ],
  cta: 'Request a Quote',
  menuOpen: 'Menu',
  menuClose: 'Close',
}

export const loader = {
  wordmark: 'Fair *Trade*',
  caption: 'From fiber to finished',
  place: 'Karachi, PK',
}

export const hero = {
  label: 'Your office on the ground in Pakistan',
  coords: '24.86° N — 67.00° E',
  headline: ['From fiber', 'to *finished*,', 'made in Pakistan.'],
  body: 'Fair Trade is your sourcing, development and quality partner on the ground in Karachi, for home textiles, apparel and leather goods.',
  primaryCta: 'Request a Quote',
  secondaryCta: 'Explore the Collection',
  cardLabel: '07 categories',
  cardTitle: 'Home textiles, apparel & leather goods',
  cardCta: 'View the collection',
  badge: `ETHICAL SOURCING · KARACHI · EST. ${brand.founded} · `, // TODO: year in brand.founded
  marquee: ['Bed Linen', 'Bath Linen', 'Kitchen Linen', 'Apparel', 'Leather Goods', 'Fabrics', 'Institutional'],
  images: [images.heroBlankets, images.heroPillows, images.heroLinen],
}

export const manifesto = {
  label: 'About',
  text: 'We are *not a middleman.* We are the people who visit the mill, check the stitch, test the wash and stand behind the shipment, so you never have to wonder what is happening on the other side of the world.',
  // TODO: replace placeholder numbers with real figures
  stats: [
    { value: 20, suffix: '+', label: 'Years in textiles' }, // TODO
    { value: 40, suffix: '', label: 'Partner mills' }, // TODO
    { value: 25, suffix: '', label: 'Countries shipped to' }, // TODO
  ],
}

export const collection = {
  label: 'The Collection',
  heading: 'Seven categories,\none *standard*.',
  body: 'Every range is developed with partner mills we have vetted ourselves, and checked by our own team before it ships.',
  scrollHint: 'Scroll to browse',
  swipeHint: 'Swipe to browse',
  cardCta: 'Request a quote',
}

export const servicesIntro = {
  label: 'Services',
  heading: 'Your office\n*on the ground*.',
  body: 'Six disciplines, one accountable team in Karachi. Use us end to end, or plug us into the part of your supply chain that needs it most.',
}

export const processIntro = {
  label: 'Process',
  heading: 'From fiber\nto *finished*.',
  body: 'One thread runs through every order. We follow it from the raw fiber to the container door, so nothing gets lost between steps.',
}

export const quality = {
  label: 'Quality',
  heading: 'Quality is a *process*,\nnot a promise.',
  body: 'Our QA team works inside the factories, not behind a desk. Orders are inspected against your standards and tested in our own wash lab before they leave Pakistan.',
  feature: {
    tag: 'QC desk, Karachi',
    title: 'Checked before it ships.',
    image: images.inspectionTable,
  },
  tiles: [
    { id: 'inline', title: 'Inline inspections', text: 'On the production floor while your order is being made, so issues are fixed early, not found late.' },
    { id: 'aql', title: 'Final random inspections (AQL)', text: 'Random sampling to the AQL level you set, before goods are packed.' },
    { id: 'wash', title: 'Wash & shrinkage testing', text: 'Washed and measured in our in-house lab.' },
    { id: 'color', title: 'Color fastness', text: 'Rubbing and washing fastness checked against your standard.' },
    { id: 'fit', title: 'Measurement & fit checks', text: 'Every size measured against your spec sheet and tolerances.' },
  ],
  // TODO: replace placeholder figure
  stat: { value: 25000, suffix: '+', label: 'Pieces inspected monthly' },
}

export const ethics = {
  label: 'Ethics & Responsibility',
  heading: 'Fair is in our name,\nand in how we *work*.',
  body: 'We only work with mills and factories we have visited ourselves, and we keep going back. Good products come from workplaces where people are paid fairly and treated with respect.',
  image: images.ethics,
  commitments: [
    { id: 'wages', title: 'Fair wages & safe workplaces', text: 'We partner with units that pay fairly and keep their floors safe.' },
    { id: 'audits', title: 'Regular factory audits', text: 'Our team visits partner units regularly, not just once at onboarding.' },
    { id: 'materials', title: 'Responsible materials', text: 'We help you choose fibers, dyes and finishes with a lighter footprint.' },
    { id: 'partnerships', title: 'Transparent partnerships', text: 'Open costing, honest timelines and clear updates on every order.' },
  ],
}

export const reach = {
  label: 'Global Reach',
  heading: 'Sourced in Pakistan.\nDelivered *worldwide*.',
  body: 'We handle documentation, consolidation and shipping from Karachi, so goods arrive where you need them, as approved.',
  origin: { name: 'Karachi', lon: 67.0, lat: 24.86 },
  markets: [
    { name: 'United States', lon: -74.0, lat: 40.7 },
    { name: 'United Kingdom', lon: -0.13, lat: 51.5 },
    { name: 'European Union', lon: 9.19, lat: 45.46 },
    { name: 'Middle East', lon: 55.27, lat: 25.2 },
    { name: 'Australia', lon: 151.2, lat: -33.87 },
  ],
}

export const testimonialsIntro = {
  label: 'Testimonials',
  prev: 'Previous testimonial',
  next: 'Next testimonial',
}

export const clients = {
  label: 'Clients',
  heading: 'Some of the brands and buyers we work with.', // TODO: confirm wording once client list is final
  // TODO: replace placeholder boxes with real client logos (SVG/PNG in /public/logos)
  logos: [
    { name: 'Logo 01', mark: 'circle', color: '#2B3A67' },
    { name: 'Logo 02', mark: 'square', color: '#B5452B' },
    { name: 'Logo 03', mark: 'arch', color: '#C9A96E' },
    { name: 'Logo 04', mark: 'stripes', color: '#2B3A67' },
    { name: 'Logo 05', mark: 'diamond', color: '#B5452B' },
    { name: 'Logo 06', mark: 'ring', color: '#8A6B2F' },
    { name: 'Logo 07', mark: 'arch', color: '#2B3A67' },
    { name: 'Logo 08', mark: 'circle', color: '#B5452B' },
    { name: 'Logo 09', mark: 'stripes', color: '#8A6B2F' },
    { name: 'Logo 10', mark: 'square', color: '#2B3A67' },
    { name: 'Logo 11', mark: 'ring', color: '#B5452B' },
    { name: 'Logo 12', mark: 'diamond', color: '#8A6B2F' },
  ],
}

export const contact = {
  label: 'Contact',
  heading: "Let's build your\nnext *order*.",
  body: 'Send us a tech pack, a sample or just an idea. A real person in Karachi replies within one working day.', // TODO: confirm response time
  sheetTitle: 'Order sheet',
  sheetRef: 'FT / RFQ',
  fields: {
    name: { label: 'Name', placeholder: 'Your full name' },
    company: { label: 'Company', placeholder: 'Brand or company' },
    email: { label: 'Email', placeholder: 'you@company.com' },
    country: { label: 'Country', placeholder: 'Where will goods ship to?' },
    category: { label: 'Product category', placeholder: 'Select a category' },
    quantity: { label: 'Estimated quantity', placeholder: 'e.g. 5,000 pieces per style' },
    message: { label: 'Message', placeholder: 'Fabric, sizes, finishes, target price, timeline…' },
    file: { label: 'Tech pack', button: 'Attach a file', hint: 'PDF, AI, ZIP, XLSX, JPG or PNG. Max 15 MB.' },
  },
  errors: {
    name: 'Please tell us your name.',
    email: 'We need an email address to reply to.',
    emailInvalid: 'That email does not look quite right. Could you check it?',
    country: 'Which country should we quote for?',
    category: 'Pick the category closest to your product.',
    message: 'A line or two about what you need helps us quote accurately.',
    fileSize: 'That file is over 15 MB. Try a smaller file or email it to us.',
    fileType: 'Please attach a PDF, AI, ZIP, XLSX, JPG or PNG file.',
    submit: 'Something went wrong sending your request. Please try again, or email us directly.',
  },
  submit: 'Send request',
  sending: 'Sending…',
  success: {
    title: 'Your order sheet is with us.',
    body: 'Thank you. Our sourcing team will review your request and reply within one working day.',
    again: 'Send another request',
  },
}

export const footer = {
  blurb: 'Sourcing, development, quality and shipping for home textiles, apparel and leather goods, from fiber to finished.',
  columns: {
    collection: 'Collection',
    services: 'Services',
    company: 'Company',
    contact: 'Contact',
  },
  company: [
    { label: 'About', href: '#about' },
    { label: 'Quality', href: '#quality' },
    { label: 'Ethics', href: '#ethics' },
    { label: 'Contact', href: '#contact' },
  ],
  backToTop: 'Back to top',
  copyright: 'Fair Trade. All rights reserved.',
  credit: 'Karachi, Pakistan',
}

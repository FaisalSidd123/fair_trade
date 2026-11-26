import { images } from './images'

/** "(04) Your office on the ground" */
export const services = [
  {
    id: 'sourcing',
    title: 'Sourcing & Vendor Onboarding',
    description: 'Finding and vetting the right mills and factories for your product, price and volume.',
    points: ['Mill and factory shortlisting', 'Capability visits before you commit', 'Onboarding to your standards'],
    image: images.sourcing,
  },
  {
    id: 'costing',
    title: 'Costing & Negotiation',
    description: 'Transparent costing breakdowns and fair price negotiation.',
    points: ['Line by line cost sheets', 'Fabric, trim and freight broken out', 'Fair prices for both sides'],
    image: images.costing,
  },
  {
    id: 'development',
    title: 'Research, Design & Development',
    description: 'Sampling, lab dips, strike offs and printing only the fabric you need.',
    points: ['Proto and salesman samples', 'Lab dips and strike offs', 'Small print runs to reduce waste'],
    image: images.development,
  },
  {
    id: 'merchandising',
    title: 'Merchandising',
    description: 'One team managing timelines, approvals and production follow up.',
    points: ['Time and action calendars', 'Approval tracking', 'Weekly production updates'],
    image: images.merchandising,
  },
  {
    id: 'quality',
    title: 'Quality Assurance & Control',
    description: 'Inline and final random inspections against your standards.',
    points: ['Inline inspections on the floor', 'Final random inspections (AQL)', 'Photo reports for every check'],
    image: images.qualityControl,
  },
  {
    id: 'lab',
    title: 'In-house Wash Test Lab',
    description: 'Wash, shrinkage and color fastness testing to international standards before goods ship.',
    points: ['Wash and shrinkage', 'Color fastness', 'Results before shipment, not after'],
    image: images.washLab,
  },
]

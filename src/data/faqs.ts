import { pricing } from './pricing'

const { standardRate, longRunRate, longRunOver } = pricing.installation

export const residentialFaqs = [
  {
    q: 'What does installation cost?',
    a: `$${standardRate} a foot for runs up to ${longRunOver} ft, and $${longRunRate} a foot for anything longer. Materials are priced separately, so you can see both numbers. Sales tax is extra.`,
  },
  {
    q: 'Do I need a permit?',
    a: 'It depends on your county or city, the height, and whether the fence encloses a pool. Height limits are usually lower in front yards. We will go through it with you before you order, but the final word belongs to your local zoning office.',
  },
  {
    q: 'What about my homeowners association?',
    a: 'Many associations limit style, color and height, and want to approve a drawing first. Send us the guidelines with your quote request and we will only suggest styles that fit them.',
  },
  {
    q: 'What happens before you dig?',
    a: 'Virginia law requires a call to 811 before digging, so underground utilities can be marked. The service is free. Private lines, such as irrigation or a gas grill line, are not covered, so tell us about any you have.',
  },
  {
    q: 'Can I buy the materials and build it myself?',
    a: 'Yes. Everything we sell can be bought as materials only. Enter your footage on a product page to get a parts list, then add it to your quote.',
  },
  {
    q: 'How soon can I get it?',
    a: 'The privacy fence and its gates are stock items. The two picket fences and the ranch fence are special orders and take about two and a half to three months.',
  },
]

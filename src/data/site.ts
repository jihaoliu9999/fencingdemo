/**
 * Business details.
 *
 * CONFIRMED values come from the project brief. Everything under `sample` is a
 * placeholder so the prototype reads like a finished site. Replace those values
 * here before launch; nothing else in the code hard-codes them.
 */
export const site = {
  name: 'Fenceaholic',
  region: 'Northern Virginia',

  sample: {
    phone: '(703) 555-0142',
    email: 'hello@fenceaholic.example',
    tradeEmail: 'trade@fenceaholic.example',
    hours: [
      ['Monday to Friday', '7:00 am to 5:00 pm'],
      ['Saturday', '8:00 am to 1:00 pm'],
      ['Sunday', 'Closed'],
    ] as const,
    responseTime: 'one business day',
    serviceAreas: [
      'Fairfax County',
      'Loudoun County',
      'Prince William County',
      'Arlington County',
      'City of Alexandria',
      'City of Fairfax',
      'Falls Church',
      'Manassas',
    ],
  },
} as const

export const nav = [
  { to: '/residential', label: 'Residential' },
  { to: '/wholesale', label: 'Wholesale' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const

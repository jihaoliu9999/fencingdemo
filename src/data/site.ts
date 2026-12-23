/**
 * Business details. `sample` values are placeholders: replace them here before
 * launch. Nothing else in the code hard-codes them.
 */
export const site = {
  name: 'McLean Cornerstone Fencing',
  slogan: 'Affordable and dependable',
  region: 'Northern Virginia',
  phone: { label: '(703) 687-7724', href: 'tel:+17036877724' },

  sample: {
    email: 'hello@mcleancornerstone.example',
    tradeEmail: 'trade@mcleancornerstone.example',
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

import type { FenceProfile } from '../components/FenceDrawing'
import type { PhotoKey } from './photos'
import { pricing } from './pricing'

/** The full range. White only. Sizes and contents come from the supplier's product pages. */

export interface Product {
  slug: string
  model?: string
  name: string
  kind: 'fence' | 'gate'
  summary: string
  description: string
  profile: FenceProfile
  /** Height in inches. */
  height: number
  size: string
  /** Starting price. Leave out to show "Price on request". */
  price?: { amount: number; unit: string }
  availability: string
  inStock: boolean
  contents: [string, string][]
  specs: [string, string][]
  photo: PhotoKey
  detailPhoto: PhotoKey
}

const specialOrder = 'Special order, about 2.5 to 3 months'

export const products: Product[] = [
  {
    slug: 'vinyl-privacy',
    model: 'ST001',
    name: 'Vinyl privacy fence',
    kind: 'fence',
    summary: 'Solid panels, 6 ft high. Nothing to stain or paint.',
    description:
      'Fifteen vertical boards lock between a top and bottom rail, with a steel insert inside the bottom rail to keep it straight. It closes the yard off completely and cleans up with a hose.',
    profile: 'privacy',
    height: 72,
    size: '6 ft high × 8 ft wide',
    price: { amount: pricing.privacy.completeSet, unit: 'per 8 ft set' },
    availability: 'In stock',
    inStock: true,
    contents: [
      ['Vertical boards', '15'],
      ['Top and bottom rails', '1 of each'],
      ['U-channel trim strips', '2'],
      ['Steel insert, bottom rail', '1'],
      ['Post, 5 in × 5 in × 96 in', '1'],
      ['Post cap', '1'],
    ],
    specs: [
      ['Panel', '6 ft high × 8 ft wide'],
      ['Color', 'White'],
      ['Material', '100% virgin vinyl, UV resistant'],
      ['Post', '5 in × 5 in × 96 in'],
      ['Post types', 'Line, end and corner'],
      ['Gates', '4 ft or 5 ft wide'],
    ],
    photo: 'privacy-white',
    detailPhoto: 'privacy-yard',
  },
  {
    slug: 'flat-top-picket',
    model: 'ST202',
    name: 'Flat-top picket fence',
    kind: 'fence',
    summary: 'Pickets finish flush under a clean top rail.',
    description:
      'A neat, open 4 ft fence for a yard or garden. The pickets stop at the top rail, so there are no points along the top edge.',
    profile: 'flat-picket',
    height: 48,
    size: '4 ft high × 8 ft wide',
    availability: specialOrder,
    inStock: false,
    contents: [
      ['Pickets, 7/8 in × 3 in × 43 in', '15'],
      ['Top and bottom rails', '1 of each'],
      ['Steel reinforcement', '1'],
      ['Posts, 4 in × 4 in × 72 in', '2'],
      ['Post cap', '1'],
    ],
    specs: [
      ['Section', '4 ft high × 8 ft wide'],
      ['Color', 'White'],
      ['Material', '100% virgin vinyl, UV resistant'],
      ['Rails', '2 in × 3 1/2 in × 94 in'],
      ['Post', '4 in × 4 in × 72 in'],
      ['Gate', '4 ft wide × 4 ft high'],
    ],
    photo: 'flat-top-homes',
    detailPhoto: 'flat-top-pool',
  },
  {
    slug: 'pointed-picket',
    model: 'ST301',
    name: 'Pointed picket fence',
    kind: 'fence',
    summary: 'The classic front-yard fence, without the repainting.',
    description:
      'Pointed pickets rise above the top rail for the traditional look. At 4 ft it marks the edge of a front yard and still leaves the house in view.',
    profile: 'pointed-picket',
    height: 48,
    size: '4 ft high × 8 ft wide',
    availability: specialOrder,
    inStock: false,
    contents: [
      ['Pickets, 7/8 in × 3 in × 45 in', '15'],
      ['Pointed picket caps', '15'],
      ['Top and bottom rails', '1 of each'],
      ['Steel reinforcement', '1'],
      ['Posts, 4 in × 4 in × 72 in', '2'],
      ['Post cap', '1'],
    ],
    specs: [
      ['Section', '4 ft high × 8 ft wide'],
      ['Color', 'White'],
      ['Material', '100% virgin vinyl, UV resistant'],
      ['Rails', '2 in × 3 1/2 in × 94 in'],
      ['Post', '4 in × 4 in × 72 in'],
      ['Gate', '4 ft wide × 4 ft high'],
    ],
    photo: 'pointed-home',
    detailPhoto: 'pointed-close',
  },
  {
    slug: 'ranch-rail',
    model: 'ST402',
    name: '3-rail ranch fence',
    kind: 'fence',
    summary: 'Three wide rails for paddocks, farms and long frontages.',
    description:
      'An open fence for horses and larger properties. Three rails run between 5 in posts, so it covers distance without blocking the view.',
    profile: 'ranch',
    height: 50,
    size: '50 in high × 8 ft wide',
    availability: specialOrder,
    inStock: false,
    contents: [
      ['Rails, 1 1/2 in × 5 1/2 in × 94 in', '3'],
      ['Posts, 5 in × 5 in × 72 in', '2'],
      ['Post cap', '1'],
    ],
    specs: [
      ['Section', '50 in high × 8 ft wide'],
      ['Color', 'White'],
      ['Material', '100% virgin vinyl, UV resistant'],
      ['Rails', '1 1/2 in × 5 1/2 in × 94 in'],
      ['Post', '5 in × 5 in × 72 in'],
      ['Gate', '4 ft wide × 5 ft high'],
    ],
    photo: 'ranch-barn',
    detailPhoto: 'ranch-field',
  },
  {
    slug: 'privacy-gate',
    name: 'Vinyl privacy gate',
    kind: 'gate',
    summary: 'Matches the privacy fence, 4 ft or 5 ft wide. Hinges included.',
    description:
      'A 6 ft high gate with a diagonal brace and a pair of heavy-duty self-closing hinges. The latch is sold separately, and an aluminum insert is available to stiffen the gate post.',
    profile: 'privacy-gate',
    height: 72,
    size: '6 ft high, 4 ft or 5 ft wide',
    price: { amount: pricing.privacyGate[4], unit: 'at 4 ft wide' },
    availability: 'In stock',
    inStock: true,
    contents: [
      ['Gate', '1'],
      ['Self-closing hinges', '1 pair'],
    ],
    specs: [
      ['Widths', '4 ft or 5 ft'],
      ['Height', '6 ft'],
      ['Color', 'White'],
      ['Material', '100% virgin vinyl, UV resistant'],
      ['Latch', 'Sold separately'],
      ['Gate post insert', 'Aluminum, 96 in long, sold separately'],
    ],
    photo: 'privacy-street',
    detailPhoto: 'privacy-yard',
  },
]

export const fences = products.filter((p) => p.kind === 'fence')
export const getProduct = (slug: string | undefined) => products.find((p) => p.slug === slug)

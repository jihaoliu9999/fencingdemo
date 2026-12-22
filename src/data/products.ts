import type { FenceProfile } from '../components/FenceDrawing'
import type { PhotoKey } from './photos'
import type { BuildSystem } from '../lib/takeoff'

/** Product range, specs and prices are SAMPLE DATA for the prototype. */

export const categories = [
  { id: 'wood', label: 'Wood', blurb: 'Cedar and pressure-treated pine' },
  { id: 'vinyl', label: 'Vinyl', blurb: 'Privacy, lattice-top and picket' },
  { id: 'metal', label: 'Aluminum & steel', blurb: 'Open styles for pools and frontages' },
  { id: 'chain-link', label: 'Chain-link', blurb: 'Galvanized and black-coated' },
  { id: 'farm', label: 'Board & rail', blurb: 'Paddock, split rail and crossbuck' },
  { id: 'gates', label: 'Gates & posts', blurb: 'Walk gates, drive gates and posts' },
] as const
export type CategoryId = (typeof categories)[number]['id']

export const uses = [
  { id: 'privacy', label: 'Privacy' },
  { id: 'pets', label: 'Dogs & kids' },
  { id: 'pool', label: 'Pool areas' },
  { id: 'front', label: 'Front yards' },
  { id: 'acreage', label: 'Acreage' },
  { id: 'commercial', label: 'Commercial sites' },
] as const
export type UseId = (typeof uses)[number]['id']

export interface Finish {
  name: string
  face: string
  /** Darker tone for shadowed parts and edges. */
  shade: string
}

export interface Product {
  slug: string
  name: string
  category: CategoryId
  uses: UseId[]
  summary: string
  description: string
  profile: FenceProfile
  heights: number[]
  defaultHeight: number
  finishes: Finish[]
  /** How it is sold and counted. */
  system: BuildSystem
  /** Sample price at `defaultHeight`: per linear foot, or per unit for gates and posts. */
  price: number
  /** Sample installation price on the same basis. Omitted where we would not install alone. */
  install?: number
  specs: [string, string][]
  photo?: PhotoKey
}

const cedar: Finish = { name: 'Natural cedar', face: '#c98f56', shade: '#99642f' }
const stained: Finish = { name: 'Walnut stain', face: '#80573a', shade: '#573822' }
const pine: Finish = { name: 'Treated pine', face: '#c6b073', shade: '#93804a' }
const weathered: Finish = { name: 'Weathered gray', face: '#a29d92', shade: '#757067' }
const white: Finish = { name: 'White', face: '#ffffff', shade: '#98a2a7' }
const almond: Finish = { name: 'Almond', face: '#e6d9bf', shade: '#bba987' }
const slate: Finish = { name: 'Slate gray', face: '#8e979c', shade: '#666f75' }
const black: Finish = { name: 'Black', face: '#24282a', shade: '#101213' }
const bronze: Finish = { name: 'Bronze', face: '#4d3d33', shade: '#2e241d' }
const galvanized: Finish = { name: 'Galvanized', face: '#959da1', shade: '#6d757a' }

export const products: Product[] = [
  {
    slug: 'dog-ear-privacy',
    name: 'Dog-ear privacy',
    category: 'wood',
    uses: ['privacy', 'pets'],
    summary: 'The standard backyard fence: solid boards, clipped corners.',
    description:
      'Boards are set edge to edge on three rails, with the top corners clipped so rain runs off the end grain. It is the simplest full-privacy fence to build and to repair, because any single board can be swapped.',
    profile: 'dog-ear',
    heights: [4, 5, 6, 8],
    defaultHeight: 6,
    finishes: [cedar, pine, stained],
    system: { type: 'boards', boardCover: 5.5 },
    price: 21,
    install: 19,
    specs: [
      ['Boards', '5/8 in × 5 1/2 in, dog-ear top'],
      ['Rails', '2×4, three per section at 6 ft'],
      ['Posts', '4×4, 8 ft on center'],
      ['Sold as', 'Loose boards or 8 ft panels'],
    ],
    photo: 'dog-ear',
  },
  {
    slug: 'board-on-board',
    name: 'Board-on-board with cap',
    category: 'wood',
    uses: ['privacy'],
    summary: 'Overlapped boards stay gap-free after the wood dries.',
    description:
      'Every joint is covered by a second board, so the fence stays solid when the lumber shrinks in its first summer. A cap rail and trim board protect the top edge and give it a finished line.',
    profile: 'board-on-board',
    heights: [6, 8],
    defaultHeight: 6,
    finishes: [cedar, stained, weathered],
    system: { type: 'boards', boardCover: 3.9 },
    price: 32,
    install: 24,
    specs: [
      ['Boards', '5/8 in × 5 1/2 in, 1 1/2 in overlap'],
      ['Top', '2×6 cap over 1×4 trim'],
      ['Rails', '2×4, three per section'],
      ['Posts', '4×4 or 6×6, 8 ft on center'],
    ],
    photo: 'garden-gate',
  },
  {
    slug: 'shadowbox',
    name: 'Shadowbox',
    category: 'wood',
    uses: ['privacy', 'pets'],
    summary: 'Looks the same from both sides and lets the wind through.',
    description:
      'Boards alternate between the front and back of the rails. Neighbors see the same fence you do, which is why many homeowner associations ask for it, and the offset gaps relieve wind load.',
    profile: 'shadowbox',
    heights: [4, 6],
    defaultHeight: 6,
    finishes: [pine, cedar, stained],
    system: { type: 'boards', boardCover: 4.4 },
    price: 25,
    install: 20,
    specs: [
      ['Boards', '5/8 in × 5 1/2 in, alternating faces'],
      ['Rails', '2×4, three per section'],
      ['Posts', '4×4, 8 ft on center'],
      ['Sold as', 'Loose boards or 8 ft panels'],
    ],
    photo: 'new-build',
  },
  {
    slug: 'horizontal-slat',
    name: 'Horizontal slat',
    category: 'wood',
    uses: ['privacy'],
    summary: 'Level boards and tight, even reveals for a modern house.',
    description:
      'Boards run level between closely spaced posts with a half-inch reveal. It needs straighter lumber and more posts than a vertical fence, so it costs a little more in both materials and labor.',
    profile: 'horizontal',
    heights: [4, 6],
    defaultHeight: 6,
    finishes: [cedar, stained, weathered],
    system: { type: 'slats', postSpacing: 6, slatPitch: 6 },
    price: 36,
    install: 27,
    specs: [
      ['Boards', '1×6, 1/2 in reveal'],
      ['Posts', '4×4, 6 ft on center'],
      ['Fixing', 'Face-screwed, stainless'],
      ['Grade', 'Select, kiln-dried'],
    ],
    photo: 'warm-boards',
  },
  {
    slug: 'spaced-picket',
    name: 'Spaced picket',
    category: 'wood',
    uses: ['front', 'pets'],
    summary: 'Pointed pickets with open gaps, ready for paint.',
    description:
      'A low, open fence that marks a front yard without closing it off. Supplied unfinished so it can be painted or stained on site.',
    profile: 'picket',
    heights: [3, 4],
    defaultHeight: 4,
    finishes: [cedar, pine, white],
    system: { type: 'boards', boardCover: 6 },
    price: 16,
    install: 17,
    specs: [
      ['Pickets', '1×4, pointed top'],
      ['Spacing', '2 1/2 in between pickets'],
      ['Rails', '2×4, two per section'],
      ['Posts', '4×4, 8 ft on center'],
    ],
  },
  {
    slug: 'vinyl-privacy',
    name: 'Vinyl privacy',
    category: 'vinyl',
    uses: ['privacy', 'pets', 'pool'],
    summary: 'Tongue-and-groove panels that only need a rinse.',
    description:
      'Panels lock together inside routed rails, so there are no visible fasteners and nothing to stain. A good match for homeowners who want full privacy and no annual upkeep.',
    profile: 'vinyl-privacy',
    heights: [4, 5, 6],
    defaultHeight: 6,
    finishes: [white, almond, slate],
    system: { type: 'panel', panelWidth: 8 },
    price: 29,
    install: 21,
    specs: [
      ['Infill', '7/8 in × 11 1/4 in tongue and groove'],
      ['Rails', '1 1/2 in × 5 1/2 in, aluminum insert'],
      ['Posts', '5 in × 5 in with cap'],
      ['Panel', '8 ft wide'],
    ],
  },
  {
    slug: 'vinyl-lattice-top',
    name: 'Vinyl lattice-top',
    category: 'vinyl',
    uses: ['privacy'],
    summary: 'Solid to shoulder height, open lattice above.',
    description:
      'A foot of lattice above a solid panel keeps the privacy where it counts and lets light into the yard behind it.',
    profile: 'vinyl-lattice',
    heights: [6],
    defaultHeight: 6,
    finishes: [white, almond],
    system: { type: 'panel', panelWidth: 8 },
    price: 35,
    install: 22,
    specs: [
      ['Infill', 'Tongue and groove, 12 in lattice top'],
      ['Rails', 'Three per section'],
      ['Posts', '5 in × 5 in with cap'],
      ['Panel', '8 ft wide'],
    ],
  },
  {
    slug: 'vinyl-picket',
    name: 'Vinyl scalloped picket',
    category: 'vinyl',
    uses: ['front', 'pets'],
    summary: 'The white picket fence, without the repainting.',
    description:
      'Pickets dip in a shallow curve between capped posts. The color runs through the material, so scratches do not show the way they do on painted wood.',
    profile: 'vinyl-picket',
    heights: [3, 4],
    defaultHeight: 4,
    finishes: [white, almond],
    system: { type: 'panel', panelWidth: 8 },
    price: 23,
    install: 18,
    specs: [
      ['Pickets', '7/8 in × 3 in, pointed cap'],
      ['Spacing', '2 3/4 in between pickets'],
      ['Posts', '4 in × 4 in with cap'],
      ['Panel', '8 ft wide'],
    ],
    photo: 'picket-beds',
  },
  {
    slug: 'aluminum-flat-top',
    name: 'Aluminum flat-top',
    category: 'metal',
    uses: ['pool', 'front', 'pets'],
    summary: 'A clean top rail and an open view. Common around pools.',
    description:
      'Powder-coated aluminum does not rust, and the panels rack to follow a slope. Pool barriers have their own height, spacing and latch rules, so tell us if the fence will enclose one.',
    profile: 'flat-top',
    heights: [4, 5, 6],
    defaultHeight: 5,
    finishes: [black, bronze, white],
    system: { type: 'panel', panelWidth: 6 },
    price: 34,
    install: 20,
    specs: [
      ['Pickets', '5/8 in square, 3 3/4 in clear'],
      ['Rails', '1 in × 1 in, three per section'],
      ['Posts', '2 in × 2 in'],
      ['Panel', '6 ft wide, rackable'],
    ],
  },
  {
    slug: 'aluminum-spear-top',
    name: 'Aluminum spear-top',
    category: 'metal',
    uses: ['front', 'commercial'],
    summary: 'The look of wrought iron at a fraction of the weight.',
    description:
      'Pickets run past the top rail and finish in a pressed spear. It suits brick colonials and entry frontages, and pairs with matching drive gates.',
    profile: 'spear-top',
    heights: [4, 5, 6],
    defaultHeight: 5,
    finishes: [black, bronze],
    system: { type: 'panel', panelWidth: 6 },
    price: 37,
    install: 21,
    specs: [
      ['Pickets', '5/8 in square with spear'],
      ['Rails', '1 in × 1 in, three per section'],
      ['Posts', '2 in × 2 in with cap'],
      ['Panel', '6 ft wide, rackable'],
    ],
  },
  {
    slug: 'steel-security',
    name: 'Welded steel security',
    category: 'metal',
    uses: ['commercial'],
    summary: 'Heavier pickets and rails for commercial perimeters.',
    description:
      'Welded steel panels with a zinc undercoat and powder finish, for properties that need a stronger barrier than aluminum without the look of chain-link.',
    profile: 'steel',
    heights: [6, 8],
    defaultHeight: 6,
    finishes: [black, bronze],
    system: { type: 'panel', panelWidth: 8 },
    price: 48,
    install: 28,
    specs: [
      ['Pickets', '1 in square, 16 ga'],
      ['Rails', '1 3/4 in, 14 ga'],
      ['Posts', '3 in square'],
      ['Panel', '8 ft wide'],
    ],
  },
  {
    slug: 'chain-link-galvanized',
    name: 'Galvanized chain-link',
    category: 'chain-link',
    uses: ['pets', 'commercial'],
    summary: 'The lowest cost per foot, and quick to put up.',
    description:
      'Zinc-coated mesh on a tubular steel frame. For long runs, dog runs and back boundaries where cost matters more than screening.',
    profile: 'chain-link',
    heights: [4, 5, 6],
    defaultHeight: 4,
    finishes: [galvanized],
    system: { type: 'mesh', postSpacing: 10, roll: 50 },
    price: 9,
    install: 11,
    specs: [
      ['Mesh', '2 in diamond, 11 ga'],
      ['Top rail', '1 3/8 in tube'],
      ['Line posts', '1 5/8 in, 10 ft on center'],
      ['Roll', '50 ft'],
    ],
  },
  {
    slug: 'chain-link-black',
    name: 'Black vinyl-coated chain-link',
    category: 'chain-link',
    uses: ['pets', 'pool'],
    summary: 'Black mesh drops out of sight against planting.',
    description:
      'The same frame with a black coating on the mesh, posts and fittings. From across a yard you look through it rather than at it.',
    profile: 'chain-link',
    heights: [4, 5, 6],
    defaultHeight: 4,
    finishes: [black],
    system: { type: 'mesh', postSpacing: 10, roll: 50 },
    price: 13,
    install: 12,
    specs: [
      ['Mesh', '2 in diamond, 9 ga over coating'],
      ['Top rail', '1 3/8 in tube, coated'],
      ['Line posts', '1 5/8 in, 10 ft on center'],
      ['Roll', '50 ft'],
    ],
    photo: 'chain-link',
  },
  {
    slug: 'chain-link-commercial',
    name: 'Commercial chain-link',
    category: 'chain-link',
    uses: ['commercial'],
    summary: 'Heavier frame and mesh for sites, yards and courts.',
    description:
      'Schedule 40 posts and 9-gauge mesh for storage yards, ball courts and job sites. Ask about privacy slats and bulk rolls.',
    profile: 'chain-link',
    heights: [6, 8, 10],
    defaultHeight: 8,
    finishes: [galvanized, black],
    system: { type: 'mesh', postSpacing: 10, roll: 50 },
    price: 24,
    install: 19,
    specs: [
      ['Mesh', '2 in diamond, 9 ga'],
      ['Top rail', '1 5/8 in, schedule 40'],
      ['Line posts', '2 3/8 in, schedule 40'],
      ['Roll', '50 ft'],
    ],
  },
  {
    slug: 'four-board-paddock',
    name: 'Four-board paddock',
    category: 'farm',
    uses: ['acreage', 'pets'],
    summary: 'The horse-country fence, in black or natural pine.',
    description:
      'Four oak or treated-pine boards on the face of each post. Built for long runs, and easy to back with wire mesh to keep dogs in.',
    profile: 'four-board',
    heights: [4, 5],
    defaultHeight: 5,
    finishes: [black, pine, white],
    system: { type: 'rails', rails: 4, railLength: 16, postSpacing: 8 },
    price: 14,
    install: 13,
    specs: [
      ['Boards', '1×6 × 16 ft, four per run'],
      ['Posts', '5 in round or 4×6'],
      ['Spacing', '8 ft on center'],
      ['Option', '2 in × 4 in welded wire backing'],
    ],
    photo: 'paddock',
  },
  {
    slug: 'split-rail',
    name: 'Split rail',
    category: 'farm',
    uses: ['acreage', 'front'],
    summary: 'Rough rails slotted through posts. No nails needed.',
    description:
      'Rails drop into mortised posts, so a run goes up quickly and follows uneven ground. Two or three rails, with optional mesh.',
    profile: 'split-rail',
    heights: [3, 4],
    defaultHeight: 4,
    finishes: [weathered, cedar],
    system: { type: 'rails', rails: 3, railLength: 10, postSpacing: 10 },
    price: 12,
    install: 11,
    specs: [
      ['Rails', '10 ft split rails, tapered ends'],
      ['Posts', 'Mortised, line, corner and end'],
      ['Spacing', '10 ft on center'],
      ['Option', 'Welded wire backing'],
    ],
    photo: 'split-rail',
  },
  {
    slug: 'crossbuck',
    name: 'Crossbuck',
    category: 'farm',
    uses: ['acreage', 'front'],
    summary: 'An X in every bay. Made for entrances and road frontage.',
    description:
      'Diagonal boards crossed between a top and bottom rail. Often used for the visible stretch by the road, with paddock board on the rest.',
    profile: 'crossbuck',
    heights: [4, 5],
    defaultHeight: 4,
    finishes: [white, black, pine],
    system: { type: 'rails', rails: 4, railLength: 8, postSpacing: 8 },
    price: 19,
    install: 16,
    specs: [
      ['Boards', '1×6, two rails and two diagonals'],
      ['Posts', '4×6'],
      ['Spacing', '8 ft on center'],
      ['Finish', 'Primed or natural'],
    ],
    photo: 'crossbuck',
  },
  {
    slug: 'wood-walk-gate',
    name: 'Wood walk gate',
    category: 'gates',
    uses: ['privacy', 'pets'],
    summary: 'A braced frame that holds square, with hardware included.',
    description:
      'A 4 ft gate on a diagonal-braced frame, supplied with strap hinges and a lockable latch. Made to match any of our wood privacy styles.',
    profile: 'walk-gate',
    heights: [4, 6],
    defaultHeight: 6,
    finishes: [cedar, pine, stained],
    system: { type: 'unit', unit: 'gate' },
    price: 285,
    install: 190,
    specs: [
      ['Opening', '4 ft'],
      ['Frame', '2×4, diagonal brace'],
      ['Hinges', 'Heavy strap, black'],
      ['Latch', 'Gravity latch, lockable'],
    ],
    photo: 'courtyard-gate',
  },
  {
    slug: 'aluminum-drive-gate',
    name: 'Aluminum double drive gate',
    category: 'gates',
    uses: ['front', 'commercial'],
    summary: 'Two arched leaves for a 12 ft driveway opening.',
    description:
      'Matches our aluminum fence lines. Supplied as a manual swing pair with drop rod, and welded so an opener can be added later.',
    profile: 'drive-gate',
    heights: [5, 6],
    defaultHeight: 5,
    finishes: [black, bronze],
    system: { type: 'unit', unit: 'gate pair' },
    price: 1480,
    install: 620,
    specs: [
      ['Opening', '12 ft, two 6 ft leaves'],
      ['Frame', '2 in square, welded'],
      ['Posts', '4 in × 4 in, included'],
      ['Hardware', 'Hinges, latch and drop rod'],
    ],
    photo: 'aluminum-gate',
  },
  {
    slug: 'treated-posts',
    name: 'Treated 4×4 posts',
    category: 'gates',
    uses: ['acreage', 'commercial'],
    summary: 'Ground-contact posts by the piece or the bundle.',
    description:
      'Pressure-treated for ground contact. Height is above grade; each post is cut long enough to set a third of it in the ground.',
    profile: 'posts',
    heights: [4, 6, 8],
    defaultHeight: 6,
    finishes: [pine],
    system: { type: 'unit', unit: 'post' },
    price: 17,
    specs: [
      ['Section', '3 1/2 in × 3 1/2 in actual'],
      ['Treatment', 'Ground contact'],
      ['Bundle', '64 pieces'],
      ['Cut lengths', '6, 9 and 12 ft'],
    ],
    photo: 'timber-shop',
  },
]

export const getProduct = (slug: string | undefined) => products.find((p) => p.slug === slug)
export const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)!.label

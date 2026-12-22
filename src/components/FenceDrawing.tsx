import { useId, type ReactElement } from 'react'
import type { Finish } from '../data/products'

/**
 * Scale elevation drawings of each fence style. One SVG unit is one inch, so
 * styles and heights can be compared side by side.
 */
export type FenceProfile =
  | 'dog-ear' | 'board-on-board' | 'shadowbox' | 'horizontal' | 'picket'
  | 'vinyl-privacy' | 'vinyl-lattice' | 'vinyl-picket'
  | 'flat-top' | 'spear-top' | 'steel' | 'chain-link'
  | 'four-board' | 'split-rail' | 'crossbuck'
  | 'walk-gate' | 'drive-gate' | 'posts'

interface Bay {
  /** Fence height in inches. */
  h: number
  /** Bay width in inches, post center to post center. */
  w: number
  finish: Finish
  uid: string
}

const range = (n: number) => Array.from({ length: Math.max(0, Math.floor(n)) }, (_, i) => i)
/** Small repeatable tone shift so wood boards do not look stamped. */
const grain = (i: number) => [0, 0.1, 0.03, 0.14, 0.06, 0.01, 0.11][(i * 5) % 7]

const R = (x: number, top: number, w: number, h: number, fill: string, key?: string | number, stroke?: string) => (
  <rect key={key} x={x} y={-top} width={w} height={h} fill={fill} stroke={stroke} strokeWidth={stroke ? 0.5 : undefined} />
)

/** Vertical board from `bottom` to `top` with a shaped head. */
function board(x: number, w: number, bottom: number, top: number, head: 'flat' | 'ear' | 'point', f: Finish, i: number, fill = f.face) {
  const c = head === 'ear' ? w * 0.24 : head === 'point' ? w / 2 : 0
  const drop = head === 'ear' ? w * 0.27 : head === 'point' ? w * 0.7 : 0
  const d = `M${x} ${-bottom}V${-(top - drop)}L${x + c} ${-top}H${x + w - c}L${x + w} ${-(top - drop)}V${-bottom}Z`
  return (
    <g key={`b${i}-${x}`}>
      <path d={d} fill={fill} stroke={f.shade} strokeWidth={0.45} />
      {f.name !== 'White' && f.name !== 'Almond' && <path d={d} fill={f.shade} opacity={grain(i)} />}
    </g>
  )
}

function post(x: number, h: number, w: number, f: Finish, cap = false) {
  return (
    <g key={`p${x}`}>
      {R(x - w / 2, h, w, h, f.face, 'post', f.shade)}
      {R(x + w * 0.18, h, w * 0.32, h, f.shade, 'side')}
      {cap && <path d={`M${x - w / 2 - 1} ${-h}h${w + 2}v-1.6h-${w + 2}zM${x - w / 2} ${-h - 1.6}L${x} ${-h - 4}L${x + w / 2} ${-h - 1.6}Z`} fill={f.face} stroke={f.shade} strokeWidth={0.5} />}
    </g>
  )
}

const rail = (y: number, t: number, w: number, f: Finish, key: string, fill = f.face) => R(0, y, w, t, fill, key, f.shade)

function balusters(h: number, w: number, f: Finish, size: number, clear: number, spear: boolean) {
  const n = Math.floor((w - clear) / (size + clear))
  const pitch = w / (n + 1)
  return range(n).map((i) => {
    const x = (i + 1) * pitch - size / 2
    const top = spear ? h - 4 : h - 1
    return (
      <g key={i}>
        {R(x, top, size, top - 2, f.face)}
        {spear && <path d={`M${x - 0.7} ${-top}L${x + size / 2} ${-h}L${x + size + 0.7} ${-top}Z`} fill={f.face} />}
      </g>
    )
  })
}

/** Infill for one bay. Posts are drawn separately on top. */
const infill: Record<FenceProfile, (b: Bay) => ReactElement[]> = {
  'dog-ear': ({ h, w, finish: f }) => {
    const n = Math.round(w / 5.65)
    return range(n).map((i) => board((i * w) / n + 0.1, w / n - 0.2, 1.5, h, 'ear', f, i))
  },
  'board-on-board': ({ h, w, finish: f }) => {
    const n = Math.round(w / 8)
    const p = w / n
    return [
      ...range(n).map((i) => board(i * p, p, 1.5, h - 2, 'flat', f, i + 3, f.shade)),
      ...range(n).map((i) => board(i * p + p * 0.17, p * 0.66, 1.5, h - 2, 'flat', f, i)),
      rail(h - 1.5, 3.5, w, f, 'trim'),
      R(-1, h, w + 2, 1.6, f.face, 'cap', f.shade),
    ]
  },
  shadowbox: ({ h, w, finish: f }) => {
    const n = Math.round(w / 8.8)
    const p = w / n
    return [
      ...range(n).map((i) => board(i * p + p * 0.5, p * 0.56, 1.5, h, 'ear', f, i, f.shade)),
      ...[h - 9, h / 2 + 2, 11].map((y, i) => rail(y, 3.5, w, f, `r${i}`, f.shade)),
      ...range(n).map((i) => board(i * p + p * 0.02, p * 0.62, 1.5, h, 'ear', f, i)),
    ]
  },
  horizontal: ({ h, w, finish: f }) => {
    const n = Math.floor((h - 1.5) / 6)
    return range(n).map((i) => (
      <g key={i}>
        {R(0, h - i * 6, w, 5.5, f.face, 'a', f.shade)}
        <rect x={0} y={-(h - i * 6)} width={w} height={5.5} fill={f.shade} opacity={grain(i)} />
      </g>
    ))
  },
  picket: ({ h, w, finish: f }) => {
    const n = Math.round(w / 6)
    return [
      ...[h - 9, 12].map((y, i) => rail(y, 3.5, w, f, `r${i}`, f.shade)),
      ...range(n).map((i) => board((i + 0.5) * (w / n) - 1.75, 3.5, 2, h, 'point', f, i)),
    ]
  },
  'vinyl-privacy': ({ h, w, finish: f }) => [
    R(0, h - 4, w, h - 8, f.face, 'field', f.shade),
    ...range(w / 11 - 1).map((i) => R((i + 1) * 11 + 1, h - 4, 0.6, h - 8, f.shade, `s${i}`)),
    rail(h - 1, 6, w, f, 'top'),
    rail(8, 6.5, w, f, 'bottom'),
  ],
  'vinyl-lattice': ({ h, w, finish: f, uid }) => [
    <defs key="defs">
      <pattern id={`lat-${uid}`} width={6} height={6} patternUnits="userSpaceOnUse">
        <path d="M0 0L6 6M6 0L0 6" stroke={f.shade} strokeWidth={2} />
        <path d="M0 0L6 6M6 0L0 6" stroke={f.face} strokeWidth={1.2} />
      </pattern>
    </defs>,
    <rect key="lat" x={0} y={-h + 4} width={w} height={13} fill={`url(#lat-${uid})`} />,
    R(0, h - 17, w, h - 21, f.face, 'field', f.shade),
    ...range(w / 11 - 1).map((i) => R((i + 1) * 11 + 1, h - 17, 0.6, h - 21, f.shade, `s${i}`)),
    rail(h - 1, 4, w, f, 'top'),
    rail(h - 15, 4.5, w, f, 'mid'),
    rail(8, 6.5, w, f, 'bottom'),
  ],
  'vinyl-picket': ({ h, w, finish: f }) => {
    const n = Math.round(w / 6.2)
    return [
      ...[h - 12, 12].map((y, i) => rail(y, 3.5, w, f, `r${i}`)),
      ...range(n).map((i) => {
        const t = (i + 0.5) / n
        return board(t * w - 1.6, 3.2, 3, h - 1 - Math.sin(t * Math.PI) * 6, 'point', f, i)
      }),
    ]
  },
  'flat-top': ({ h, w, finish: f }) => [
    ...balusters(h, w, f, 0.9, 3.75, false),
    ...[h, h - 7, 8].map((y, i) => rail(y, 1.5, w, f, `r${i}`)),
  ],
  'spear-top': ({ h, w, finish: f }) => [
    ...balusters(h, w, f, 0.9, 3.75, true),
    ...[h - 7, h - 14, 8].map((y, i) => rail(y, 1.5, w, f, `r${i}`)),
  ],
  steel: ({ h, w, finish: f }) => [
    ...balusters(h, w, f, 1.4, 3.9, true),
    ...[h - 8, h / 2, 9].map((y, i) => rail(y, 2.2, w, f, `r${i}`)),
  ],
  'chain-link': ({ h, w, finish: f, uid }) => [
    <defs key="defs">
      <pattern id={`mesh-${uid}`} width={4} height={4} patternUnits="userSpaceOnUse">
        <path d="M0 0L4 4M4 0L0 4" stroke={f.face} strokeWidth={0.5} fill="none" />
      </pattern>
    </defs>,
    <rect key="mesh" x={0} y={-h} width={w} height={h - 1} fill={`url(#mesh-${uid})`} />,
    rail(h, 1.8, w, f, 'top'),
    rail(2, 0.6, w, f, 'tension'),
  ],
  'four-board': ({ h, w, finish: f }) => range(4).map((i) => rail(h - 2 - i * ((h - 6) / 4), 5.5, w, f, `r${i}`)),
  'split-rail': ({ h, w, finish: f }) =>
    range(3).map((i) => {
      const y = -(h - 5 - i * ((h - 6) / 3))
      return (
        <g key={i}>
          <path d={`M-2 ${y + 1.4}Q${w * 0.3} ${y - 1.4 + i * 0.5} ${w * 0.55} ${y - 0.4}T${w + 2} ${y + 1}L${w + 2} ${y + 3.6}Q${w * 0.6} ${y + 6.2} ${w * 0.35} ${y + 5}T-2 ${y + 4}Z`} fill={f.face} stroke={f.shade} strokeWidth={0.5} />
          <path d={`M4 ${y + 2.8}Q${w * 0.5} ${y + 1.6} ${w - 6} ${y + 2.6}`} stroke={f.shade} strokeWidth={0.4} fill="none" />
        </g>
      )
    }),
  crossbuck: ({ h, w, finish: f }) => {
    const top = h - 8
    const bot = 9
    return [
      <path key="d1" d={`M0 ${-top}L${w} ${-bot}`} stroke={f.shade} strokeWidth={6} />,
      <path key="d1f" d={`M0 ${-top}L${w} ${-bot}`} stroke={f.face} strokeWidth={5} />,
      <path key="d2" d={`M0 ${-bot}L${w} ${-top}`} stroke={f.shade} strokeWidth={6} />,
      <path key="d2f" d={`M0 ${-bot}L${w} ${-top}`} stroke={f.face} strokeWidth={5} />,
      rail(h - 2, 5.5, w, f, 'top'),
      rail(12, 5.5, w, f, 'bottom'),
    ]
  },
  'walk-gate': ({ h, w, finish: f }) => {
    const gw = 46
    const gx = (w - gw) / 2
    const side = Math.max(1, Math.round((gx - 3) / 5.6))
    const hinge = '#1b1e20'
    return [
      ...range(side).flatMap((i) => {
        const bw = (gx - 3) / side
        return [
          board(i * bw + 0.1, bw - 0.2, 1.5, h, 'ear', f, i),
          board(w - (i + 1) * bw + 0.1, bw - 0.2, 1.5, h, 'ear', f, i + 2),
        ]
      }),
      post(gx - 1, h + 3, 4, f),
      post(gx + gw + 1, h + 3, 4, f),
      ...range(8).map((i) => board(gx + 1.5 + (i * (gw - 3)) / 8, (gw - 3) / 8 - 0.2, 3, h - 1, 'flat', f, i + 1)),
      <path key="z" d={`M${gx + 4} -10L${gx + gw - 4} ${-h + 11}`} stroke={f.shade} strokeWidth={5} />,
      <path key="zf" d={`M${gx + 4} -10L${gx + gw - 4} ${-h + 11}`} stroke={f.face} strokeWidth={4.2} />,
      R(gx + 1.5, h - 5, gw - 3, 4, f.face, 'gt', f.shade),
      R(gx + 1.5, 12, gw - 3, 4, f.face, 'gb', f.shade),
      R(gx - 2, h - 6.2, 19, 1.6, hinge, 'h1'),
      R(gx - 2, 10.8, 19, 1.6, hinge, 'h2'),
      R(gx + gw - 7, h * 0.56, 8, 1.8, hinge, 'latch'),
      <circle key="ring" cx={gx + gw - 6} cy={-h * 0.56 + 3.6} r={1.7} fill="none" stroke={hinge} strokeWidth={0.7} />,
    ]
  },
  'drive-gate': ({ h, w, finish: f }) => {
    const rise = (x: number) => h - 8 + Math.sin((x / w) * Math.PI) * 14
    const n = 30
    return [
      ...range(n).map((i) => {
        const x = ((i + 0.5) / n) * w
        return R(x - 0.5, rise(x), 1, rise(x) - 4, f.face, i)
      }),
      <path key="arch" d={`M2 ${-rise(2)}Q${w / 2} ${-h - 20} ${w - 2} ${-rise(w - 2)}`} stroke={f.face} strokeWidth={2} fill="none" />,
      rail(h - 14, 1.6, w, f, 'r1'),
      rail(h * 0.42, 1.6, w, f, 'r2'),
      rail(7, 2, w, f, 'r3'),
      R(w / 2 - 2.6, rise(w / 2), 2, rise(w / 2) - 3, f.face, 'm1'),
      R(w / 2 + 0.6, rise(w / 2), 2, rise(w / 2) - 3, f.face, 'm2'),
      R(w / 2 - 4, h * 0.5, 8, 2.4, f.shade, 'latch'),
    ]
  },
  posts: ({ h, w, finish: f }) =>
    range(7).map((i) => post(((i + 1) * w) / 8, h, 3.6, f)),
}

/** Post width, height above the fence line, and cap, by style. */
const postStyle: Record<FenceProfile, { w: number; up: number; cap?: boolean; behind?: boolean } | null> = {
  'dog-ear': { w: 3.6, up: -3, behind: true },
  'board-on-board': { w: 4, up: 0, behind: true },
  shadowbox: { w: 3.6, up: 2 },
  horizontal: { w: 3.6, up: 0 },
  picket: { w: 3.6, up: 1 },
  'vinyl-privacy': { w: 5, up: 2, cap: true },
  'vinyl-lattice': { w: 5, up: 2, cap: true },
  'vinyl-picket': { w: 4.4, up: 2, cap: true },
  'flat-top': { w: 2.4, up: 1.5, cap: true },
  'spear-top': { w: 2.4, up: 1.5, cap: true },
  steel: { w: 3.2, up: 2, cap: true },
  'chain-link': { w: 2.2, up: 1.5 },
  'four-board': { w: 5, up: 0 },
  'split-rail': { w: 5, up: 1 },
  crossbuck: { w: 5, up: 1 },
  'walk-gate': null,
  'drive-gate': { w: 4.6, up: 4, cap: true },
  posts: null,
}

interface Props {
  profile: FenceProfile
  height: number
  finish: Finish
  bays?: number
  bayWidth?: number
  /** Height of the drawing area in feet, so several drawings can share a scale. */
  frame?: number
  /** Show the height as a dimension line. */
  dimension?: boolean
  title?: string
}

export function FenceDrawing({ profile, height, finish, bays = 2, bayWidth, frame = height + 1.2, dimension, title }: Props) {
  const uid = useId().replace(/\W/g, '')
  const h = height * 12
  const w = bayWidth ?? (profile === 'drive-gate' ? 144 : 96)
  const count = profile === 'drive-gate' ? 1 : bays
  const run = w * count
  const pad = 7
  const left = dimension ? 30 : pad
  const top = frame * 12
  const p = postStyle[profile]
  const posts = p && range(count + 1).map((i) => post(i * w, h + p.up, p.w, finish, p.cap))

  return (
    <svg
      className="fence-drawing"
      viewBox={`${-left} ${-top} ${run + left + pad} ${top + 5}`}
      preserveAspectRatio="xMidYMax meet"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {p?.behind && posts}
      {range(count).map((i) => (
        <g key={i} transform={`translate(${i * w} 0)`}>
          {infill[profile]({ h, w, finish, uid: `${uid}${i}` })}
        </g>
      ))}
      {!p?.behind && posts}
      <path d={`M${-left} 0H${run + pad}`} className="ground" />
      {dimension && (
        <g className="dimension">
          <path d={`M-18 0V${-h}M-22 ${-h}h8`} />
          <text x={-24} y={-h / 2} textAnchor="middle" transform={`rotate(-90 -24 ${-h / 2})`} dy="2">
            {height} ft
          </text>
        </g>
      )}
    </svg>
  )
}

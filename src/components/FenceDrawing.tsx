import type { ReactElement } from 'react'

/**
 * Scale elevation drawings of each fence style. One SVG unit is one inch, so
 * styles can be compared side by side. Sizes follow the supplier's specs.
 */
export type FenceProfile = 'privacy' | 'flat-picket' | 'pointed-picket' | 'ranch' | 'privacy-gate'

/** Face and edge tones for white vinyl. */
const white = { face: '#ffffff', shade: '#8f9aa6' }
type Color = typeof white

interface Bay {
  h: number
  c: Color
  gateWidth: number
}

const SECTION = 96
const range = (n: number) => Array.from({ length: n }, (_, i) => i)

/** Rectangle whose top edge sits `top` inches above grade. */
const box = (key: string | number, x: number, top: number, w: number, h: number, c: Color) => (
  <rect key={key} x={x} y={-top} width={w} height={h} fill={c.face} stroke={c.shade} strokeWidth={0.6} />
)

function post(x: number, h: number, size: number, c: Color) {
  const half = size / 2
  return (
    <g key={`post${x}`}>
      {box('face', x - half, h, size, h, c)}
      <rect x={x + half * 0.4} y={-h} width={half * 0.6} height={h} fill={c.shade} opacity={0.35} />
      <path
        d={`M${x - half - 0.8} ${-h}h${size + 1.6}v-1.4h-${size + 1.6}zM${x - half} ${-h - 1.4}L${x} ${-h - 3.6}L${x + half} ${-h - 1.4}Z`}
        fill={c.face}
        stroke={c.shade}
        strokeWidth={0.6}
      />
    </g>
  )
}

/** Boards between two rails, shared by the privacy fence and its gate. */
function privacyPanel(x: number, w: number, h: number, boards: number, c: Color) {
  return (
    <g key={`panel${x}`}>
      {range(boards).map((i) => box(i, x + (i * w) / boards, h - 5, w / boards, h - 12, c))}
      {box('top', x, h - 1, w, 5.5, c)}
      {box('bottom', x, 8.5, w, 6, c)}
    </g>
  )
}

function pickets(h: number, c: Color, pointed: boolean) {
  const pitch = (SECTION - 4) / 15
  return range(15).map((i) => {
    const x = 2 + pitch * (i + 0.5) - 1.5
    if (!pointed) return box(`p${i}`, x, h - 3, 3, h - 6, c)
    return (
      <path
        key={`p${i}`}
        d={`M${x} -3V${-(h - 3)}L${x + 1.5} ${-h}L${x + 3} ${-(h - 3)}V-3Z`}
        fill={c.face}
        stroke={c.shade}
        strokeWidth={0.6}
      />
    )
  })
}

const bay: Record<FenceProfile, (b: Bay) => ReactElement[]> = {
  privacy: ({ h, c }) => [privacyPanel(0, SECTION, h, 15, c)],
  'flat-picket': ({ h, c }) => [...pickets(h, c, false), box('top', 0, h - 1, SECTION, 3.5, c), box('bottom', 0, 8, SECTION, 3.5, c)],
  'pointed-picket': ({ h, c }) => [box('top', 0, h - 9, SECTION, 3.5, c), box('bottom', 0, 10, SECTION, 3.5, c), ...pickets(h, c, true)],
  ranch: ({ h, c }) => [0, 1, 2].map((i) => box(i, 0, h - 3 - i * 15, SECTION, 5.5, c)),
  'privacy-gate': ({ h, c, gateWidth }) => {
    const gate = gateWidth * 12
    const x = (SECTION * 1.5 - gate) / 2
    const inner = gate - 5
    const metal = '#1b1e20'
    return [
      privacyPanel(0, x, h, Math.round(x / 6.4), c),
      privacyPanel(x + gate, x, h, Math.round(x / 6.4), c),
      privacyPanel(x + 2.5, inner, h, Math.round(inner / 6.4), c),
      <path key="brace" d={`M${x + 5} -9L${x + gate - 5} ${-(h - 8)}`} stroke={c.shade} strokeWidth={4.6} />,
      <path key="brace-face" d={`M${x + 5} -9L${x + gate - 5} ${-(h - 8)}`} stroke={c.face} strokeWidth={3.4} />,
      post(x, h + 2, 5, c),
      post(x + gate, h + 2, 5, c),
      <rect key="h1" x={x - 1} y={-(h - 2)} width={9} height={3} fill={metal} />,
      <rect key="h2" x={x - 1} y={-8} width={9} height={3} fill={metal} />,
      <rect key="latch" x={x + gate - 8} y={-h * 0.6} width={9} height={3.4} fill={metal} />,
    ]
  },
}

interface Props {
  profile: FenceProfile
  /** Height in inches. */
  height: number
  bays?: number
  gateWidth?: number
  /** Height of the drawing area in inches, so several drawings can share a scale. */
  frame?: number
}

export function FenceDrawing({ profile, height, bays = 1, gateWidth = 4, frame = 84 }: Props) {
  const isGate = profile === 'privacy-gate'
  const count = isGate ? 1 : bays
  const width = isGate ? SECTION * 1.5 : SECTION
  const run = width * count
  const postSize = profile === 'flat-picket' || profile === 'pointed-picket' ? 4 : 5
  const pad = 7
  return (
    <svg className="fence-drawing" viewBox={`${-pad} ${-frame} ${run + pad * 2} ${frame + 1}`} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {range(count).map((i) => (
        <g key={i} transform={`translate(${i * width} 0)`}>
          {bay[profile]({ h: height, c: white, gateWidth })}
        </g>
      ))}
      {range(count + 1).map((i) => post(i * width, height + 2, postSize, white))}
      <path d={`M${-pad} 0H${run + pad}`} className="ground" />
    </svg>
  )
}

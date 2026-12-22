import type { Product } from '../data/products'

/** How a product is assembled, which decides what a run of it is made of. */
export type BuildSystem =
  | { type: 'boards'; boardCover: number }
  | { type: 'slats'; postSpacing: number; slatPitch: number }
  | { type: 'panel'; panelWidth: number }
  | { type: 'mesh'; postSpacing: number; roll: number }
  | { type: 'rails'; rails: number; railLength: number; postSpacing: number }
  | { type: 'unit'; unit: string }

export interface TakeoffInput {
  product: Product
  height: number
  /** Linear feet, or a count for products sold by the unit. */
  quantity: number
  gates: number
}

export interface TakeoffLine {
  item: string
  quantity: number
  unit: string
}

export interface Takeoff {
  lines: TakeoffLine[]
  materials: number
  installation: number | null
}

const GATE_WIDTH_FT = 4
/** Sample allowance per walk gate. */
export const GATE_PRICE = { materials: 285, installation: 190 }

/** Taller fences use more material. Sample curve, not a real price list. */
export function heightFactor(product: Product, height: number) {
  return 1 + (height / product.defaultHeight - 1) * 0.8
}

/** Rounded quantities for a straight run. For planning only, not for ordering. */
export function calculateTakeoff({ product, height, quantity, gates }: TakeoffInput): Takeoff {
  const { system } = product
  const factor = heightFactor(product, height)

  if (system.type === 'unit') {
    return {
      lines: [{ item: product.name, quantity, unit: quantity === 1 ? 'piece' : 'pieces' }],
      materials: Math.round(product.price * factor * quantity),
      installation: product.install ? product.install * quantity : null,
    }
  }

  const run = Math.max(0, quantity - gates * GATE_WIDTH_FT)
  const spacing =
    system.type === 'boards' ? 8 : system.type === 'panel' ? system.panelWidth : system.postSpacing
  const bays = Math.ceil(run / spacing)
  const posts = bays + 1 + gates
  const railsPerBay = height >= 8 ? 4 : height > 4 ? 3 : 2
  const lines: TakeoffLine[] = []
  const add = (item: string, qty: number, unit = 'pieces') => {
    if (qty > 0) lines.push({ item, quantity: Math.ceil(qty), unit })
  }

  switch (system.type) {
    case 'boards':
      add(`Boards, ${height} ft`, (run * 12) / system.boardCover)
      add('Rails, 2×4 × 8 ft', bays * railsPerBay)
      break
    case 'slats':
      add(`Boards, 1×6 × ${system.postSpacing} ft`, bays * Math.floor((height * 12) / system.slatPitch))
      break
    case 'panel':
      add(`Panels, ${height} ft × ${system.panelWidth} ft`, bays)
      break
    case 'mesh':
      add(`Mesh, ${height} ft × ${system.roll} ft`, run / system.roll, 'rolls')
      add('Top rail, 21 ft', run / 21)
      break
    case 'rails':
      add(`Rails, ${system.railLength} ft`, (run / system.railLength) * system.rails)
      break
  }
  add('Posts', posts)
  add('Walk gates with hardware', gates)
  add('Concrete, 50 lb bags', posts * 2, 'bags')

  return {
    lines,
    materials: Math.round(run * product.price * factor + gates * GATE_PRICE.materials),
    installation: product.install
      ? Math.round(run * product.install * (1 + (factor - 1) * 0.5) + gates * GATE_PRICE.installation)
      : null,
  }
}

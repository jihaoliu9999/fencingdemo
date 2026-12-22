import { installationRate, pricing } from '../data/pricing'
import { getProduct, type Product } from '../data/products'

export interface Configuration {
  slug: string
  color: string
  /** Linear feet for a fence, or a count for gates sold alone. */
  quantity: number
  gates: number
  /** Width in feet. */
  gateWidth: number
  /** Add an aluminum insert for each gate post. */
  reinforced: boolean
  installed: boolean
}

export interface TakeoffLine {
  item: string
  quantity: number
  /** Omitted when the price is on request. */
  amount?: number
}

export interface Takeoff {
  lines: TakeoffLine[]
  /** Null when materials are priced on request. */
  materials: number | null
  installation: number | null
}

const SECTION_FT = 8

/** Counts parts for one straight, level run and prices them where we have a price. */
export function calculateTakeoff(config: Configuration, product: Product = getProduct(config.slug)!): Takeoff {
  const lines: TakeoffLine[] = []
  const priced = Boolean(product.price)
  const add = (item: string, quantity: number, unitPrice?: number) => {
    if (quantity > 0) {
      lines.push({ item, quantity, amount: priced && unitPrice !== undefined ? unitPrice * quantity : undefined })
    }
  }
  const { gateWidth } = config
  const gates = product.kind === 'gate' ? config.quantity : config.gates

  if (product.kind === 'fence') {
    const run = Math.max(0, config.quantity - gates * gateWidth)
    // Each set carries one post, so a run needs one more to finish, plus one more per gate.
    const sections = Math.ceil(run / SECTION_FT)
    const extraPosts = gates + 1
    if (priced) {
      add('Complete set (panel, post, cap)', sections, pricing.privacy.completeSet)
      add('Extra post', extraPosts, pricing.privacy.post)
      add('Extra post cap', extraPosts, pricing.privacy.postCap)
    } else {
      add('8 ft section', sections)
      add('Post', sections + extraPosts)
      add('Post cap', sections + extraPosts)
    }
  }
  add(`Gate, ${gateWidth} ft wide`, gates, pricing.privacyGate[gateWidth])
  add('Gate latch', gates, pricing.gateLatch)
  if (config.reinforced) add('Aluminum gate post insert', gates, pricing.gatePostInsert)

  return {
    lines,
    materials: priced ? lines.reduce((sum, l) => sum + (l.amount ?? 0), 0) : null,
    installation:
      config.installed && product.kind === 'fence' ? config.quantity * installationRate(config.quantity) : null,
  }
}

/** What we can total now. `partial` means some materials still need a price. */
export function takeoffTotal(t: Takeoff) {
  return { amount: (t.materials ?? 0) + (t.installation ?? 0), partial: t.materials === null }
}

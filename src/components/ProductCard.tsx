import { Link } from 'react-router'
import type { Product } from '../data/products'
import { money } from '../lib/format'
import { FenceDrawing } from './FenceDrawing'

export const priceUnit = (p: Product) => (p.system.type === 'unit' ? `per ${p.system.unit}` : 'per ft')

export function ProductCard({ product: p }: { product: Product }) {
  const [low, high] = [p.heights[0], p.heights[p.heights.length - 1]]
  return (
    <Link to={`/products/${p.slug}`} className="product-card">
      <div className="product-figure">
        <FenceDrawing
          profile={p.profile}
          height={p.defaultHeight}
          finish={p.finishes[0]}
          bays={p.profile === 'walk-gate' || p.profile === 'posts' ? 1 : 2}
          bayWidth={p.profile === 'walk-gate' || p.profile === 'posts' ? 144 : undefined}
          frame={8.4}
        />
      </div>
      <div className="product-body">
        <h3>{p.name}</h3>
        <p>{p.summary}</p>
        <dl>
          <div>
            <dt>Materials</dt>
            <dd>{money(p.price)} <small>{priceUnit(p)}</small></dd>
          </div>
          <div>
            <dt>Heights</dt>
            <dd>{low === high ? low : `${low} to ${high}`} ft</dd>
          </div>
        </dl>
      </div>
    </Link>
  )
}

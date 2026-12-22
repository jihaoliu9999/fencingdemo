import { Link } from 'react-router'
import type { Product } from '../data/products'
import { money } from '../lib/format'
import { Photo } from './Photo'

export function PriceLine({ product: p }: { product: Product }) {
  return p.price ? (
    <><strong>{money(p.price.amount)}</strong> {p.price.unit}</>
  ) : (
    <strong>Price on request</strong>
  )
}

export function ProductCard({ product: p, sizes }: { product: Product; sizes: string }) {
  return (
    <Link to={`/products/${p.slug}`} className="product-card">
      <Photo name={p.photo} sizes={sizes} />
      <div className="product-body">
        <h3>{p.name}</h3>
        <p>{p.summary}</p>
        <p className="card-price"><PriceLine product={p} /></p>
        <p className="card-meta">{p.size}. {p.availability}.</p>
      </div>
    </Link>
  )
}

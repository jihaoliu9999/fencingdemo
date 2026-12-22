import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { getProduct } from '../data/products'
import { money } from '../lib/format'
import { FenceDrawing } from './FenceDrawing'

const run = ['ranch-rail', 'flat-top-picket', 'pointed-picket', 'vinyl-privacy', 'privacy-gate'].map((slug) => getProduct(slug)!)

/** One continuous fence, a bay of each style, all at the same scale. */
export function FenceRun() {
  const ref = useRef<HTMLUListElement>(null)
  const [built, setBuilt] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setBuilt(true)
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setBuilt(true)
        seen.disconnect()
      },
      { threshold: 0.15 },
    )
    seen.observe(el)
    return () => seen.disconnect()
  }, [])

  return (
    <ul className="fence-run" ref={ref} data-built={built}>
      {run.map((p, i) => (
        <li key={p.slug} data-wide={p.kind === 'gate'} style={{ '--i': i } as CSSProperties}>
          <Link to={`/products/${p.slug}`}>
            <span className="bay">
              <FenceDrawing profile={p.profile} height={p.height} color={p.colors[0]} />
            </span>
            <strong>{p.name}</strong>
            <span className="bay-note">{p.price ? `From ${money(p.price.amount)}` : 'Price on request'}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

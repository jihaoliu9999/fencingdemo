import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { getProduct } from '../data/products'
import { FenceDrawing } from './FenceDrawing'

const run: [slug: string, label: string][] = [
  ['split-rail', 'Split rail'],
  ['vinyl-picket', 'Picket'],
  ['dog-ear-privacy', 'Dog-ear'],
  ['shadowbox', 'Shadowbox'],
  ['vinyl-privacy', 'Vinyl privacy'],
  ['aluminum-spear-top', 'Aluminum'],
  ['chain-link-galvanized', 'Chain-link'],
  ['four-board-paddock', 'Paddock'],
]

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
      {run.map(([slug, label], i) => {
        const p = getProduct(slug)!
        return (
          <li key={slug} style={{ '--i': i } as CSSProperties}>
            <Link to={`/products/${slug}`}>
              <span className="bay">
                <FenceDrawing profile={p.profile} height={p.defaultHeight} finish={p.finishes[0]} bays={1} frame={6.8} />
              </span>
              <strong>{label}</strong>
              <span className="bay-height">{p.defaultHeight} ft</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

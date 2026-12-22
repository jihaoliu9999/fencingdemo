import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { ProductCard } from '../components/ProductCard'
import { Sample } from '../components/Sample'
import { categories, categoryLabel, products, uses } from '../data/products'
import { plural } from '../lib/format'
import { usePageTitle } from '../lib/use-page'

const sorts = { featured: 'Our order', low: 'Price: low to high', high: 'Price: high to low' }
type Sort = keyof typeof sorts

export function Products() {
  usePageTitle('Fencing products')
  // Filters live in the URL so a filtered view can be shared and the back button works.
  const [params, setParams] = useSearchParams()
  const category = categories.find((c) => c.id === params.get('category'))?.id
  const use = uses.find((u) => u.id === params.get('use'))?.id
  const query = params.get('q') ?? ''
  const sort: Sort = (params.get('sort') ?? '') in sorts ? (params.get('sort') as Sort) : 'featured'

  // The router applies URL changes as a transition, so the box keeps its own text while typing.
  const [search, setSearch] = useState(query)
  const [syncedQuery, setSyncedQuery] = useState(query)
  if (query !== syncedQuery) {
    setSyncedQuery(query)
    if (query.trim() !== search.trim() && document.activeElement?.id !== 'catalog-search') setSearch(query)
  }

  const clearFilters = () => {
    setSearch('')
    setParams({}, { replace: true, preventScrollReset: true })
  }

  const set = (key: string, value?: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true, preventScrollReset: true },
    )

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    const found = products.filter((p) => {
      if (category && p.category !== category) return false
      if (use && !p.uses.includes(use)) return false
      const text = [p.name, p.summary, p.description, categoryLabel(p.category), ...p.finishes.map((f) => f.name)].join(' ').toLowerCase()
      return words.every((w) => text.includes(w))
    })
    if (sort === 'featured') return found
    return [...found].sort((a, b) => (sort === 'low' ? a.price - b.price : b.price - a.price))
  }, [category, use, query, sort])

  const filtered = Boolean(category || use || query)

  return (
    <div className="wrap catalog">
      <header className="catalog-head">
        <h1>Fencing products</h1>
        <p>Every style is drawn to scale. Open one to change the height and finish and to work out what a run needs. <Sample>Sample range and prices</Sample></p>
      </header>

      <div className="filters">
        <div className="chips" role="group" aria-label="Category">
          <button type="button" aria-pressed={!category} onClick={() => set('category')}>All</button>
          {categories.map((c) => (
            <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => set('category', c.id)}>{c.label}</button>
          ))}
        </div>
        <div className="filter-row">
          <label>
            <span>Search</span>
            <input
              id="catalog-search"
              type="search"
              value={search}
              placeholder="Cedar, lattice, black"
              onChange={(e) => {
                setSearch(e.target.value)
                set('q', e.target.value)
              }}
            />
          </label>
          <label>
            <span>Use</span>
            <select value={use ?? ''} onChange={(e) => set('use', e.target.value)}>
              <option value="">Any use</option>
              {uses.map((u) => <option key={u.id} value={u.id}>{u.label}</option>)}
            </select>
          </label>
          <label>
            <span>Sort</span>
            <select value={sort} onChange={(e) => set('sort', e.target.value === 'featured' ? '' : e.target.value)}>
              {Object.entries(sorts).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div className="result-row">
        <p role="status">{plural(results.length, 'product')}</p>
        {filtered && <button type="button" className="text-link" onClick={clearFilters}>Clear filters</button>}
      </div>

      {results.length > 0 ? (
        <ul className="product-grid">
          {results.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
        </ul>
      ) : (
        <div className="empty">
          <h2>Nothing matches those filters</h2>
          <p>Try a broader search, or clear the filters to see all {products.length} products.</p>
          <button type="button" className="btn btn-outline" onClick={clearFilters}>Clear filters</button>
        </div>
      )}
    </div>
  )
}

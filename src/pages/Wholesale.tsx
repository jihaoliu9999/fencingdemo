import { useId, useState } from 'react'
import { Link } from 'react-router'
import { CtaBand } from '../components/CtaBand'
import { Estimator } from '../components/Estimator'
import { Photo } from '../components/Photo'
import { Sample } from '../components/Sample'
import { categories, products, type Finish } from '../data/products'
import { usePageTitle } from '../lib/use-page'

const buyers = [
  { title: 'Fence contractors', body: 'Boards, panels, posts and fittings for the week’s jobs, from one supplier.' },
  { title: 'Home builders', body: 'The same fence, repeated across every lot in a phase, priced once.' },
  { title: 'Developers', body: 'Perimeter, amenity and pool fencing quoted from your site plan.' },
  { title: 'Businesses and property managers', body: 'Security fencing, enclosures and replacement sections.' },
]

const fenceProducts = products.filter((p) => p.system.type !== 'unit')

export function Wholesale() {
  usePageTitle('Wholesale and contractor supply')
  const id = useId()
  const [slug, setSlug] = useState('dog-ear-privacy')
  const product = products.find((p) => p.slug === slug)!
  const [height, setHeight] = useState(product.defaultHeight)
  const [finish, setFinish] = useState<Finish>(product.finishes[0])

  const choose = (next: string) => {
    const p = products.find((x) => x.slug === next)!
    setSlug(next)
    setHeight(p.defaultHeight)
    setFinish(p.finishes[0])
  }

  return (
    <>
      <section className="page-hero page-hero-dark">
        <div className="wrap">
          <div>
            <h1>Fence materials, priced for the trade.</h1>
            <p>Supplier-direct lumber, vinyl, metal and chain-link for contractors, builders, developers and businesses in Northern Virginia.</p>
            <div className="actions">
              <Link to="/quote?type=trade" className="btn btn-light">Request trade pricing</Link>
              <a href="#takeoff" className="btn btn-outline-light" onClick={(e) => { e.preventDefault(); document.getElementById('takeoff')?.scrollIntoView({ behavior: 'smooth' }) }}>
                Build a parts list
              </a>
            </div>
          </div>
          <Photo name="timber-shop" sizes="(min-width: 900px) 50vw, 100vw" priority />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>Who we supply</h2>
          <dl className="buyers">
            {buyers.map((b) => (
              <div key={b.title}><dt>{b.title}</dt><dd>{b.body}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section tint" id="takeoff">
        <div className="wrap">
          <div className="section-head">
            <h2>Parts list for a run</h2>
            <p>Pick a system and enter the footage. The quantities update as you go, and you can send the list to us as a quote request.</p>
          </div>
          <Estimator key={slug} product={product} height={height} finish={finish} onHeight={setHeight} onFinish={setFinish} defaultQuantity={400}>
            <div className="field field-system">
              <label htmlFor={id}>Fence system</label>
              <select id={id} value={slug} onChange={(e) => choose(e.target.value)}>
                {categories.filter((c) => c.id !== 'gates').map((c) => (
                  <optgroup key={c.id} label={c.label}>
                    {fenceProducts.filter((p) => p.category === c.id).map((p) => (
                      <option key={p.slug} value={p.slug}>{p.name}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
          </Estimator>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split-photo">
          <Photo name="warehouse" sizes="(min-width: 900px) 55vw, 100vw" focus="35% 60%" />
          <div>
            <h2>How trade orders work</h2>
            <p className="lede">Send a parts list, a drawing or a site plan. We price it as one order, and the pricing reflects the volume.</p>
            <ul className="ticks">
              <li>Trade pricing quoted per order, not published online</li>
              <li>Loose boards, full panels, rolls or pallets</li>
              <li>Pickup or job-site delivery</li>
              <li>Repeat orders from a saved list</li>
            </ul>
            <p className="table-note"><Sample>Draft terms</Sample> Delivery, minimums and account terms to be confirmed.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>What we supply</h2><Link to="/products" className="text-link">Open the catalog</Link></div>
          <ul className="stock">
            {categories.map((c) => (
              <li key={c.id}>
                <Link to={`/products?category=${c.id}`}>
                  <strong>{c.label}</strong>
                  <span>{c.blurb}</span>
                  <span>{products.filter((p) => p.category === c.id).length} products</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Pricing a job this week?" body="Send the footage and the spec. We will come back with trade pricing.">
        <Link to="/quote?type=trade" className="btn btn-light">Request trade pricing</Link>
      </CtaBand>
    </>
  )
}

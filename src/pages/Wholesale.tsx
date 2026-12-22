import { useId, useState } from 'react'
import { Link } from 'react-router'
import { CtaBand } from '../components/CtaBand'
import { Estimator } from '../components/Estimator'
import { Photo } from '../components/Photo'
import { Sample } from '../components/Sample'
import { fences, getProduct, products, type Color } from '../data/products'
import { money } from '../lib/format'
import { usePageTitle } from '../lib/use-page'

const buyers = [
  { title: 'Fence contractors', body: 'Panels, posts, caps and gate hardware for the week’s jobs.' },
  { title: 'Home builders', body: 'The same fence, repeated across every lot in a phase, priced once.' },
  { title: 'Developers', body: 'Privacy, picket and ranch runs quoted from your site plan.' },
  { title: 'Businesses and property managers', body: 'Screening, enclosures and replacement sections.' },
]

export function Wholesale() {
  usePageTitle('Wholesale and contractor supply')
  const id = useId()
  const [slug, setSlug] = useState('vinyl-privacy')
  const product = getProduct(slug)!
  const [color, setColor] = useState<Color>(product.colors[0])

  const choose = (next: string) => {
    setSlug(next)
    setColor(getProduct(next)!.colors[0])
  }

  return (
    <>
      <section className="page-hero page-hero-dark">
        <div className="wrap">
          <div>
            <h1>Vinyl fence, priced for the trade.</h1>
            <p>Supplier-direct panels, posts, gates and hardware for contractors, builders, developers and businesses in Northern Virginia.</p>
            <div className="actions">
              <Link to="/quote?type=trade" className="btn btn-light">Request trade pricing</Link>
              <a href="#takeoff" className="btn btn-outline-light" onClick={(e) => { e.preventDefault(); document.getElementById('takeoff')?.scrollIntoView({ behavior: 'smooth' }) }}>
                Build a parts list
              </a>
            </div>
          </div>
          <Photo name="privacy-corner" sizes="(min-width: 900px) 50vw, 100vw" priority />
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

      <section className="section backdrop" id="takeoff">
        <div className="wrap">
          <div className="section-head">
            <h2>Parts list for a run</h2>
            <p>Pick a style and enter the footage. The quantities update as you go, and you can send the list to us as a quote request.</p>
          </div>
          <Estimator key={slug} product={product} color={color} onColor={setColor} defaultQuantity={400}>
            <div className="field field-system">
              <label htmlFor={id}>Fence style</label>
              <select id={id} value={slug} onChange={(e) => choose(e.target.value)}>
                {fences.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
              </select>
            </div>
          </Estimator>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split-photo">
          <Photo name="privacy-grey" className="photo-crop" sizes="(min-width: 900px) 55vw, 100vw" focus="50% 45%" />
          <div>
            <h2>How trade orders work</h2>
            <p className="lede">Send a parts list, a drawing or a site plan. We price it as one order, and the pricing reflects the volume.</p>
            <ul className="ticks">
              <li>Trade pricing quoted per order, not published online</li>
              <li>Full sets, or panels, posts and caps by the piece</li>
              <li>Pickup or job-site delivery</li>
              <li>Repeat orders from a saved list</li>
            </ul>
            <p className="table-note"><Sample>Draft terms</Sample> Delivery, minimums and account terms to be confirmed.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>What we supply</h2><Link to="/products#parts" className="text-link">See the parts price list</Link></div>
          <ul className="stock">
            {products.map((p) => (
              <li key={p.slug}>
                <Link to={`/products/${p.slug}`}>
                  <strong>{p.name}</strong>
                  <span>{p.size}. {p.availability}.</span>
                  <span>{p.price ? `From ${money(p.price.amount)}` : 'On request'}</span>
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

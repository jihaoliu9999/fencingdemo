import { Link } from 'react-router'
import { CtaBand } from '../components/CtaBand'
import { FenceDrawing } from '../components/FenceDrawing'
import { ProductCard } from '../components/ProductCard'
import { partsList, pricing } from '../data/pricing'
import { fences, getProduct } from '../data/products'
import { money } from '../lib/format'
import { usePageTitle } from '../lib/use-page'

export function Products() {
  usePageTitle('Vinyl fences, gates and parts')
  const gate = getProduct('privacy-gate')!
  return (
    <>
      <div className="wrap catalog">
        <header className="catalog-head">
          <h1>Vinyl fences and gates</h1>
          <p>Four styles, all 100% virgin vinyl and UV resistant. Open one to enter your footage and get a parts list.</p>
        </header>
        <ul className="product-grid">
          {fences.map((p) => (
            <li key={p.slug}><ProductCard product={p} sizes="(min-width: 700px) 50vw, 100vw" /></li>
          ))}
        </ul>
      </div>

      <section className="section backdrop">
        <div className="wrap split split-photo">
          <FenceDrawing profile={gate.profile} height={gate.height} color={gate.colors[0]} />
          <div>
            <h2>Privacy gates</h2>
            <p className="lede">{gate.summary}</p>
            <dl className="buyers">
              {Object.entries(pricing.privacyGate).map(([w, price]) => (
                <div key={w} className="price-row"><dt>{w} ft wide × 6 ft high</dt><dd>{money(price)}</dd></div>
              ))}
            </dl>
            <p className="table-note">The picket and ranch fences have matching 4 ft gates, priced on request.</p>
            <Link to={`/products/${gate.slug}`} className="text-link">Gate details and hardware</Link>
          </div>
        </div>
      </section>

      <section className="section" id="parts">
        <div className="wrap split">
          <div>
            <h2>Privacy fence price list</h2>
            <p className="lede">White PVC, by the piece. A complete set costs less than buying the panel, post and cap separately.</p>
          </div>
          <div>
            <table className="price-list">
              <thead><tr><th scope="col">Item</th><th scope="col">Price</th></tr></thead>
              <tbody>
                {partsList.map((p) => (
                  <tr key={p.item}>
                    <th scope="row">{p.item}<span>{p.detail}</span></th>
                    <td>{money(p.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="table-note">Prices exclude sales tax.</p>
          </div>
        </div>
      </section>

      <CtaBand title="Know your footage?" body="Work out a run on any product page, or send us the length and we will do it.">
        <Link to="/quote" className="btn btn-light">Get a quote</Link>
      </CtaBand>
    </>
  )
}

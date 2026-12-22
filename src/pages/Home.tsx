import { useState } from 'react'
import { Link } from 'react-router'
import { CtaBand } from '../components/CtaBand'
import { FenceRun } from '../components/FenceRun'
import { Photo } from '../components/Photo'
import { Sample } from '../components/Sample'
import { Segmented } from '../components/Segmented'
import { Steps } from '../components/Steps'
import { getProduct } from '../data/products'
import { money, number } from '../lib/format'
import { calculateTakeoff } from '../lib/takeoff'
import { usePageTitle } from '../lib/use-page'

const example = getProduct('dog-ear-privacy')!
const exampleRun = { product: example, height: 6, quantity: 150, gates: 1 }

export function Home() {
  usePageTitle()
  const [service, setService] = useState<'supply' | 'install'>('install')
  const estimate = calculateTakeoff(exampleRun)
  const installation = service === 'install' ? (estimate.installation ?? 0) : 0
  const total = estimate.materials + installation

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Quality fencing at supplier-direct prices.</h1>
          <p>Wood, vinyl, metal and chain-link for homes and job sites across Northern Virginia. Buy the materials, or have us install them too.</p>
          <div className="actions">
            <Link to="/quote" className="btn btn-light">Get a quote</Link>
            <Link to="/products" className="btn btn-outline-light">Browse products</Link>
          </div>
        </div>
        <Photo name="garden-gate" className="hero-photo" sizes="(min-width: 900px) 58vw, 100vw" priority />
      </section>

      <section className="section tint run-section">
        <div className="wrap section-head">
          <h2>Find your fence</h2>
          <p>Drawn to the same scale, so you can compare height and how much each one hides. Pick a style for sizes and pricing.</p>
        </div>
        <FenceRun />
        <div className="wrap run-more">
          <Link to="/products" className="text-link">See the full catalog</Link>
        </div>
      </section>

      <section className="section divisions">
        <div className="wrap">
          <article className="division-home">
            <Photo name="dog-yard" sizes="(min-width: 900px) 60vw, 100vw" focus="60% 50%" />
            <div>
              <h2>For your home</h2>
              <p>Privacy, a yard the dog stays in, or a front fence that suits the house. Take the materials home or leave the build to us.</p>
              <Link to="/residential" className="text-link">Residential fencing and installation</Link>
            </div>
          </article>
          <article className="division-trade">
            <Photo name="warehouse" sizes="(min-width: 900px) 40vw, 100vw" focus="35% 60%" />
            <div>
              <h2>For the trade</h2>
              <p>Boards, panels, posts, mesh and gates by the piece or the pallet, for contractors, builders and developers.</p>
              <Link to="/wholesale" className="text-link">Wholesale and contractor supply</Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section pricing">
        <div className="wrap">
          <div className="pricing-copy">
            <h2>A price you can read line by line</h2>
            <p>We sell at supplier-direct prices, so the material cost is right there on the page. Installation is a separate line. Leave it off and the materials price stays the same.</p>
            <Segmented
              label="Show the price for"
              value={service}
              options={[
                { value: 'supply', label: 'Materials only' },
                { value: 'install', label: 'Installed' },
              ]}
              onChange={setService}
            />
            <Link to={`/products/${example.slug}`} className="text-link">Change the length, height or finish</Link>
          </div>
          <div className="quote-sheet">
            <header>
              <h3>Dog-ear privacy, cedar</h3>
              <p>{number(exampleRun.quantity)} ft at {exampleRun.height} ft tall, one walk gate</p>
            </header>
            <ul>
              {estimate.lines.map((l) => (
                <li key={l.item}><span>{l.item}</span><span>{number(l.quantity)}</span></li>
              ))}
            </ul>
            <dl>
              <div><dt>Materials</dt><dd>{money(estimate.materials)}</dd></div>
              <div data-off={service === 'supply'}><dt>Installation</dt><dd>{service === 'install' ? money(installation) : 'Not included'}</dd></div>
              <div className="total"><dt>Total <Sample>Sample price</Sample></dt><dd>{money(total)}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>From first call to finished fence</h2></div>
          <Steps
            steps={[
              { title: 'Tell us the run', body: 'Send a rough length, a height and a style. A sketch or a phone photo is plenty.' },
              { title: 'Get an itemized quote', body: 'Materials and installation on separate lines, so you can choose either or both.' },
              { title: 'We check the site', body: 'For installs, we measure, look at the slope and talk through permits and utility marking.' },
              { title: 'Pick up or build', body: 'Collect the materials, or we set the posts, hang the gates and clear up.' },
            ]}
          />
        </div>
      </section>

      <CtaBand title="Know your footage?" body="Send us the length and the style. That is enough to start a quote.">
        <Link to="/quote" className="btn btn-light">Get a quote</Link>
        <Link to="/contact" className="btn btn-outline-light">Ask a question</Link>
      </CtaBand>
    </>
  )
}

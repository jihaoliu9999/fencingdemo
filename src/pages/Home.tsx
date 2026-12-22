import { useState } from 'react'
import { Link } from 'react-router'
import { CtaBand } from '../components/CtaBand'
import { FenceRun } from '../components/FenceRun'
import { Photo } from '../components/Photo'
import { Segmented } from '../components/Segmented'
import { Steps } from '../components/Steps'
import { pricing } from '../data/pricing'
import { money, number } from '../lib/format'
import { calculateTakeoff, takeoffTotal, type Configuration } from '../lib/takeoff'
import { usePageTitle } from '../lib/use-page'

const example: Configuration = {
  slug: 'vinyl-privacy', color: 'White', quantity: 150, gates: 1, gateWidth: 4, reinforced: false, installed: true,
}
const { standardRate, longRunRate, longRunOver } = pricing.installation

export function Home() {
  usePageTitle()
  const [service, setService] = useState<'supply' | 'install'>('install')
  const estimate = calculateTakeoff({ ...example, installed: service === 'install' })
  const { amount: total } = takeoffTotal(estimate)

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Vinyl fencing at supplier-direct prices.</h1>
          <p>Quality privacy, picket and ranch fence for homes and job sites across Northern Virginia. Buy the materials, or have us install them too.</p>
          <div className="actions">
            <Link to="/quote" className="btn btn-light">Get a quote</Link>
            <Link to="/products" className="btn btn-outline-light">Browse products</Link>
          </div>
        </div>
        <Photo name="privacy-white" className="hero-photo" sizes="(min-width: 900px) 58vw, 100vw" priority />
      </section>

      <section className="section backdrop run-section">
        <div className="wrap section-head">
          <h2>Find your fence</h2>
          <p>Four styles and a matching gate, drawn to the same scale. Pick one for sizes, colors and pricing.</p>
        </div>
        <FenceRun />
        <div className="wrap run-more">
          <Link to="/products" className="text-link">See products and parts</Link>
        </div>
      </section>

      <section className="section divisions">
        <div className="wrap">
          <article className="division-home">
            <Photo name="pointed-home" sizes="(min-width: 900px) 60vw, 100vw" />
            <div>
              <h2>For your home</h2>
              <p>Privacy out back, or a picket fence that suits the front of the house. Take the materials home or leave the build to us.</p>
              <Link to="/residential" className="text-link">Residential fencing and installation</Link>
            </div>
          </article>
          <article className="division-trade">
            <Photo name="privacy-corner" sizes="(min-width: 900px) 50vw, 100vw" focus="65% 50%" />
            <div>
              <h2>For the trade</h2>
              <p>Panels, posts, caps, gates and hardware for contractors, builders and developers.</p>
              <Link to="/wholesale" className="text-link">Wholesale and contractor supply</Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section pricing">
        <div className="wrap">
          <div className="pricing-copy">
            <h2>A price you can read line by line</h2>
            <p>Materials and installation are separate lines, so you can take either or both. Installation is ${standardRate} a foot up to {longRunOver} ft, and ${longRunRate} a foot for longer runs.</p>
            <Segmented
              label="Show the price for"
              value={service}
              options={[
                { value: 'supply', label: 'Materials only' },
                { value: 'install', label: 'Installed' },
              ]}
              onChange={setService}
            />
            <Link to={`/products/${example.slug}`} className="text-link">Price your own length</Link>
          </div>
          <div className="quote-sheet">
            <header>
              <h3>White vinyl privacy fence</h3>
              <p>{number(example.quantity)} ft at 6 ft high, with one 4 ft gate</p>
            </header>
            <ul>
              {estimate.lines.map((l) => (
                <li key={l.item}><span>{number(l.quantity)} × {l.item.charAt(0).toLowerCase() + l.item.slice(1)}</span><span>{money(l.amount ?? 0)}</span></li>
              ))}
            </ul>
            <dl>
              <div><dt>Materials</dt><dd>{money(estimate.materials ?? 0)}</dd></div>
              <div data-off={service === 'supply'}><dt>Installation</dt><dd>{estimate.installation === null ? 'Not included' : money(estimate.installation)}</dd></div>
              <div className="total"><dt>Total before tax</dt><dd>{money(total)}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>From first call to finished fence</h2></div>
          <Steps
            steps={[
              { title: 'Tell us the run', body: 'Send a rough length and a style. A sketch or a phone photo is plenty.' },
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

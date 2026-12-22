import { Link } from 'react-router'
import { CtaBand } from '../components/CtaBand'
import { Faq } from '../components/Faq'
import { FenceDrawing } from '../components/FenceDrawing'
import { Photo } from '../components/Photo'
import { Sample } from '../components/Sample'
import { Steps } from '../components/Steps'
import { residentialFaqs } from '../data/faqs'
import { getProduct, type UseId } from '../data/products'
import { site } from '../data/site'
import { usePageTitle } from '../lib/use-page'

const needs: { use: UseId; slug: string; title: string; body: string }[] = [
  { use: 'privacy', slug: 'board-on-board', title: 'Privacy', body: 'Solid boards or panels at 6 ft and up.' },
  { use: 'pets', slug: 'shadowbox', title: 'Dogs and kids', body: 'No gaps to squeeze through, and gates that latch.' },
  { use: 'pool', slug: 'aluminum-flat-top', title: 'A pool', body: 'Open metal styles that keep the water in view.' },
  { use: 'front', slug: 'vinyl-picket', title: 'A front yard', body: 'Low pickets that mark the edge and keep the view.' },
  { use: 'acreage', slug: 'four-board-paddock', title: 'Acreage', body: 'Board and rail for long runs over rolling ground.' },
]

const options: [string, string, string][] = [
  ['Itemized parts list', 'Yes', 'Yes'],
  ['Cut to your heights', 'Yes', 'Yes'],
  ['On-site measure', 'You measure', 'We measure'],
  ['Permit and HOA paperwork', 'Yours to file', 'We help you prepare it'],
  ['Post setting and build', 'You or your contractor', 'Our installers'],
  ['Old fence removal', 'Not included', 'Quoted on request'],
]

export function Residential() {
  usePageTitle('Residential fencing and installation')
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div>
            <h1>A fence that suits the house and the budget.</h1>
            <p>Buy materials at supplier-direct prices and build it yourself, or have us handle the job from measuring to the last gate latch.</p>
            <div className="actions">
              <Link to="/quote?type=homeowner" className="btn btn-primary">Get a home quote</Link>
              <Link to="/products" className="btn btn-outline">Browse styles</Link>
            </div>
          </div>
          <Photo name="new-build" sizes="(min-width: 900px) 55vw, 100vw" focus="30% 40%" priority />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>What is the fence for?</h2></div>
          <ul className="needs">
            {needs.map((n) => {
              const p = getProduct(n.slug)!
              return (
                <li key={n.use}>
                  <Link to={`/products?use=${n.use}`}>
                    <span className="need-figure">
                      <FenceDrawing profile={p.profile} height={p.defaultHeight} finish={p.finishes[0]} bays={1} frame={6.6} />
                    </span>
                    <h3>{n.title}</h3>
                    <p>{n.body}</p>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split">
          <div>
            <h2>Build it yourself, or hand it over</h2>
            <p className="lede">The materials and their price are the same either way. What changes is who does the work.</p>
            <Photo name="privacy-garden" sizes="(min-width: 900px) 40vw, 100vw" />
          </div>
          <div className="table-wrap">
            <table className="compare">
              <thead>
                <tr><td /><th scope="col">Materials only</th><th scope="col">Installed</th></tr>
              </thead>
              <tbody>
                {options.map(([label, a, b]) => (
                  <tr key={label}><th scope="row">{label}</th><td>{a}</td><td>{b}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="table-note"><Sample>Draft scope</Sample> Service details to be confirmed by Fenceaholic.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>How an installation goes</h2></div>
          <Steps
            steps={[
              { title: 'Quote', body: 'You send length, height and style. We send back a line-by-line price.' },
              { title: 'Site visit', body: 'We measure, check the grade and agree where gates and corners go.' },
              { title: 'Marking', body: 'Permits are settled and 811 marks the utilities before anyone digs.' },
              { title: 'Build', body: 'Posts are set first and left to cure, then rails, boards and gates.' },
            ]}
          />
        </div>
      </section>

      <section className="section photo-pair" aria-label="Representative styles">
        <div className="wrap">
          <figure>
            <Photo name="picket-beds" sizes="(min-width: 900px) 50vw, 100vw" />
            <figcaption><Link to="/products/vinyl-picket">Picket</Link> around a kitchen garden</figcaption>
          </figure>
          <figure>
            <Photo name="courtyard-gate" sizes="(min-width: 900px) 40vw, 100vw" />
            <figcaption><Link to="/products/wood-walk-gate">Wood gates</Link> onto a patio</figcaption>
          </figure>
          <p className="photo-note">Representative photos, not Fenceaholic projects.</p>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split split-faq">
          <div>
            <h2>Before you build</h2>
            <p className="lede">The questions homeowners should settle first. Have another? <Link to="/contact">Ask us</Link>.</p>
            <h3 className="area-title">Service area <Sample>To confirm</Sample></h3>
            <p>{site.sample.serviceAreas.join(', ')}.</p>
          </div>
          <Faq items={residentialFaqs} />
        </div>
      </section>

      <CtaBand title="Ready for a number?" body="Tell us the length and the style. Add photos of the yard later if you have them.">
        <Link to="/quote?type=homeowner" className="btn btn-light">Get a home quote</Link>
      </CtaBand>
    </>
  )
}

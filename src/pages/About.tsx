import { Link } from 'react-router'
import { CtaBand } from '../components/CtaBand'
import { Photo } from '../components/Photo'
import { Sample } from '../components/Sample'
import { site } from '../data/site'
import { usePageTitle } from '../lib/use-page'

export function About() {
  usePageTitle('About')
  return (
    <>
      <section className="about-hero">
        <div className="wrap">
          <h1>We sell good fence, and we keep the price fair.</h1>
          <p className="lede">McLean Cornerstone Fencing supplies and installs vinyl fencing in Northern Virginia. We work with the homeowner replacing one side of a yard and the builder fencing a whole phase, and both buy from the same supply.</p>
        </div>
        <div className="wrap">
          <Photo name="privacy-street" sizes="(min-width: 1240px) 1160px, 100vw" focus="50% 60%" priority />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>One supply, two ways to buy</h2>
          <div className="prose">
            <p>Our wholesale side sells fencing materials to contractors, builders, developers and businesses at supplier-direct prices. Our residential side sells those same materials to homeowners, and installs them for anyone who would rather not dig post holes.</p>
            <p>Buying for both means a homeowner replacing forty feet gets materials from the same supply as a builder ordering four thousand.</p>
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split split-photo">
          <Photo name="ranch-barn" sizes="(min-width: 900px) 55vw, 100vw" />
          <div>
            <h2>What we hold to</h2>
            <dl className="buyers">
              <div><dt>Affordable means fairly priced</dt><dd>We save on how we buy, not on the quality of the fence.</dd></div>
              <div><dt>Every quote is itemized</dt><dd>Materials and labor sit on separate lines, so you can see what each one costs.</dd></div>
              <div><dt>The right fence, not the biggest</dt><dd>If a lower or simpler style does the job, we will say so.</dd></div>
            </dl>
            <p className="table-note"><Sample>Draft wording</Sample> Commitments to be approved by McLean Cornerstone Fencing.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>Where we work</h2>
          <div>
            <ul className="areas">{site.sample.serviceAreas.map((a) => <li key={a}>{a}</li>)}</ul>
            <p className="table-note"><Sample>To confirm</Sample> Proposed service area. Not on the list? <Link to="/contact">Ask us</Link>.</p>
          </div>
        </div>
      </section>

      <CtaBand title="Come to us with a sketch" body="Or a photo, or just a street and a rough length. We will take it from there.">
        <Link to="/quote" className="btn btn-light">Get a quote</Link>
        <Link to="/contact" className="btn btn-outline-light">Contact us</Link>
      </CtaBand>
    </>
  )
}

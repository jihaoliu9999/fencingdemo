import { Link } from 'react-router'
import { products } from '../data/products'
import { nav, site } from '../data/site'
import { Logo } from './Logo'
import { Sample } from './Sample'

export function Footer() {
  const s = site.sample
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo />
          <p className="slogan">{site.slogan}</p>
          <p>Vinyl fence supply and installation for homes, builders and businesses in {site.region}.</p>
        </div>
        <nav aria-label="Pages">
          <h2>Pages</h2>
          {nav.map((n) => (
            <Link key={n.to} to={n.to}>{n.label}</Link>
          ))}
          <Link to="/quote">Get a quote</Link>
        </nav>
        <nav aria-label="Products">
          <h2>Products</h2>
          {products.map((p) => (
            <Link key={p.slug} to={`/products/${p.slug}`}>{p.name}</Link>
          ))}
          <Link to="/products#parts">Parts price list</Link>
        </nav>
        <div>
          <h2>Contact</h2>
          <a href={site.phone.href}>{site.phone.label}</a>
          <a href={`mailto:${s.email}`}>{s.email}</a>
          <p>{s.hours[0][0]}<br />{s.hours[0][1]}</p>
          <p><Sample>Sample email and hours</Sample></p>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {site.name}. Prototype for review.</p>
        <p>Product photos from our supplier. Prices exclude sales tax.</p>
      </div>
    </footer>
  )
}

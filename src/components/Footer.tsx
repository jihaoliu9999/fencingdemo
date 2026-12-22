import { Link } from 'react-router'
import { categories } from '../data/products'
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
          <p>Fence supply and installation for homes, builders and businesses in {site.region}.</p>
        </div>
        <nav aria-label="Pages">
          <h2>Pages</h2>
          {nav.map((n) => (
            <Link key={n.to} to={n.to}>{n.label}</Link>
          ))}
          <Link to="/quote">Get a quote</Link>
        </nav>
        <nav aria-label="Product categories">
          <h2>Products</h2>
          {categories.map((c) => (
            <Link key={c.id} to={`/products?category=${c.id}`}>{c.label}</Link>
          ))}
        </nav>
        <div>
          <h2>Contact <Sample /></h2>
          <a href={`tel:${s.phone.replace(/\D/g, '')}`}>{s.phone}</a>
          <a href={`mailto:${s.email}`}>{s.email}</a>
          <p>{s.hours[0][0]}<br />{s.hours[0][1]}</p>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {site.name}. Prototype for review.</p>
        <Link to="/credits">Photo credits</Link>
      </div>
    </footer>
  )
}

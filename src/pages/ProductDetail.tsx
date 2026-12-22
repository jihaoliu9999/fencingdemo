import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { Estimator } from '../components/Estimator'
import { Photo } from '../components/Photo'
import { PriceLine, ProductCard } from '../components/ProductCard'
import { getProduct, products, type Product } from '../data/products'
import { usePageTitle } from '../lib/use-page'
import { NotFound } from './NotFound'

export function ProductDetail() {
  const product = getProduct(useParams().slug)
  return product ? <Detail key={product.slug} product={product} /> : <NotFound />
}

function Detail({ product: p }: { product: Product }) {
  usePageTitle(p.name)
  const [color, setColor] = useState(p.colors[0])
  const others = products.filter((x) => x.slug !== p.slug)

  return (
    <>
      <div className="wrap product-page">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/products">All products</Link></nav>
        <div className="product-top">
          <Photo name={color.photo ?? p.photo} className="product-photo" sizes="(min-width: 900px) 58vw, 100vw" priority />
          <div className="product-intro">
            <h1>{p.name}</h1>
            <p className="lede">{p.description}</p>
            <p className="product-price"><PriceLine product={p} /></p>
            <dl className="facts">
              <div><dt>Size</dt><dd>{p.size}</dd></div>
              <div><dt>Colors</dt><dd>{p.colors.length > 1 ? p.colors.map((c) => c.name).join(', ') : `${p.colors[0].name}. Ask about others.`}</dd></div>
              <div><dt>Availability</dt><dd>{p.availability}</dd></div>
            </dl>
          </div>
        </div>
      </div>

      <section className="section backdrop">
        <div className="wrap">
          <div className="section-head"><h2>{p.kind === 'gate' ? 'Price your gate' : 'Price your run'}</h2></div>
          <Estimator product={p} color={color} onColor={setColor} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Specification</h2>
            <dl className="specs">
              {p.model && <div><dt>Model</dt><dd>{p.model}</dd></div>}
              {p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <h3 className="contents-title">{p.kind === 'gate' ? 'Each gate includes' : 'Each complete set includes'}</h3>
            <dl className="contents">
              {p.contents.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
          <Photo name={p.detailPhoto} sizes="(min-width: 900px) 55vw, 100vw" />
        </div>
      </section>

      <section className="section section-last">
        <div className="wrap">
          <div className="section-head"><h2>Other styles</h2></div>
          <ul className="product-grid product-grid-small">
            {others.map((r) => <li key={r.slug}><ProductCard product={r} sizes="(min-width: 900px) 25vw, 50vw" /></li>)}
          </ul>
        </div>
      </section>
    </>
  )
}

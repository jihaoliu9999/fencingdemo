import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { Estimator } from '../components/Estimator'
import { FenceDrawing } from '../components/FenceDrawing'
import { Photo } from '../components/Photo'
import { ProductCard, priceUnit } from '../components/ProductCard'
import { Sample } from '../components/Sample'
import { categoryLabel, getProduct, products, uses, type Product } from '../data/products'
import { money } from '../lib/format'
import { usePageTitle } from '../lib/use-page'
import { NotFound } from './NotFound'

export function ProductDetail() {
  const product = getProduct(useParams().slug)
  return product ? <Detail key={product.slug} product={product} /> : <NotFound />
}

function Detail({ product: p }: { product: Product }) {
  usePageTitle(p.name)
  const [height, setHeight] = useState(p.defaultHeight)
  const [finish, setFinish] = useState(p.finishes[0])
  const single = p.profile === 'walk-gate' || p.profile === 'posts'

  const related = [
    ...products.filter((x) => x.category === p.category),
    ...products.filter((x) => x.category !== p.category && x.uses[0] === p.uses[0]),
  ].filter((x) => x.slug !== p.slug).slice(0, 3)

  return (
    <>
      <div className="wrap product-page">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/products">Products</Link>
          <Link to={`/products?category=${p.category}`}>{categoryLabel(p.category)}</Link>
        </nav>

        <div className="product-top">
          <div className="product-stage">
            <FenceDrawing
              profile={p.profile}
              height={height}
              finish={finish}
              bays={single ? 1 : 2}
              bayWidth={single ? 144 : undefined}
              frame={Math.max(...p.heights) + 1.2}
              dimension
              title={`${p.name}, ${height} ft tall, ${finish.name}`}
            />
          </div>
          <div className="product-intro">
            <h1>{p.name}</h1>
            <p className="lede">{p.description}</p>
            <p className="product-price">
              <strong>{money(p.price)}</strong> {priceUnit(p)}, materials at {p.defaultHeight} ft <Sample>Sample price</Sample>
            </p>
            <ul className="tags" aria-label="Good for">
              {p.uses.map((u) => (
                <li key={u}><Link to={`/products?use=${u}`}>{uses.find((x) => x.id === u)!.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <section className="section tint">
        <div className="wrap">
          <div className="section-head"><h2>{p.system.type === 'unit' ? 'Work out your order' : 'Work out your run'}</h2></div>
          <Estimator product={p} height={height} finish={finish} onHeight={setHeight} onFinish={setFinish} />
        </div>
      </section>

      <section className="section">
        <div className={`wrap split${p.photo ? '' : ' split-solo'}`}>
          <div>
            <h2>Specification</h2>
            <dl className="specs">
              {p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              <div><dt>Heights</dt><dd>{p.heights.map((h) => `${h} ft`).join(', ')}</dd></div>
              <div><dt>Finishes</dt><dd>{p.finishes.map((f) => f.name).join(', ')}</dd></div>
            </dl>
            <p className="table-note"><Sample>Sample spec</Sample> Final sizes depend on the supplier.</p>
          </div>
          {p.photo && (
            <figure>
              <Photo name={p.photo} sizes="(min-width: 900px) 50vw, 100vw" />
              <figcaption>Representative photo. Details vary from the product listed.</figcaption>
            </figure>
          )}
        </div>
      </section>

      <section className="section section-last">
        <div className="wrap">
          <div className="section-head"><h2>Compare with</h2></div>
          <ul className="product-grid">
            {related.map((r) => <li key={r.slug}><ProductCard product={r} /></li>)}
          </ul>
        </div>
      </section>
    </>
  )
}

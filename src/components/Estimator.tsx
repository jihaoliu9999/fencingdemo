import { useId, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { installationRate, pricing } from '../data/pricing'
import type { Color, Product } from '../data/products'
import { money, number, plural } from '../lib/format'
import { useQuoteList } from '../lib/quote-list'
import { calculateTakeoff, takeoffTotal, type Configuration } from '../lib/takeoff'
import { FenceDrawing } from './FenceDrawing'
import { Segmented } from './Segmented'
import { Stepper } from './Stepper'

interface Props {
  product: Product
  color: Color
  onColor: (c: Color) => void
  defaultQuantity?: number
  /** Extra controls placed before the others. */
  children?: ReactNode
}

/** Turns a length of fence into a parts list and a price. */
export function Estimator({ product, color, onColor, defaultQuantity = 150, children }: Props) {
  const id = useId()
  const isGate = product.kind === 'gate'
  const hasPrice = Boolean(product.price)
  const [quantity, setQuantity] = useState(isGate ? 1 : defaultQuantity)
  const [gates, setGates] = useState(1)
  const [gateWidth, setGateWidth] = useState(4)
  const [reinforced, setReinforced] = useState(false)
  const [installed, setInstalled] = useState(false)
  const [added, setAdded] = useState<string | null>(null)
  const { add } = useQuoteList()

  const gateCount = isGate ? 0 : gates
  const anyGate = isGate || gates > 0
  const config: Configuration = {
    slug: product.slug, color: color.name, quantity, gates: gateCount, gateWidth,
    reinforced: anyGate && reinforced, installed: installed && !isGate,
  }
  const result = calculateTakeoff(config, product)
  const total = takeoffTotal(result)
  const key = JSON.stringify(config)
  const { standardRate, longRunRate, longRunOver } = pricing.installation

  return (
    <div className="estimator">
      <div className="estimator-inputs">
        {children}
        {product.colors.length > 1 && (
          <fieldset className="swatches">
            <legend>Color: <span>{color.name}</span></legend>
            {product.colors.map((c) => (
              <label key={c.name} title={c.name}>
                <input type="radio" name={`${id}color`} checked={c.name === color.name} onChange={() => onColor(c)} />
                <span style={{ background: c.face }} />
                <span className="sr-only">{c.name}</span>
              </label>
            ))}
          </fieldset>
        )}
        {isGate ? (
          <Stepper label="Gates" value={quantity} min={1} max={99} onChange={setQuantity} />
        ) : (
          <>
            <Stepper label="Length" suffix="ft" value={quantity} min={10} max={5000} step={10} onChange={setQuantity} />
            <Stepper label="Gates" value={gates} min={0} max={Math.min(9, Math.floor(quantity / 10))} onChange={setGates} />
          </>
        )}
        {anyGate && hasPrice && (
          <Segmented
            label="Gate width"
            value={String(gateWidth)}
            options={Object.keys(pricing.privacyGate).map((w) => ({ value: w, label: `${w} ft` }))}
            onChange={(w) => setGateWidth(Number(w))}
          />
        )}
        {!isGate && (
          <Segmented
            label="Service"
            value={installed ? 'install' : 'supply'}
            options={[
              { value: 'supply', label: 'Materials only' },
              { value: 'install', label: 'Installed' },
            ]}
            onChange={(v) => setInstalled(v === 'install')}
          />
        )}
        {anyGate && hasPrice && (
          <label className="check">
            <input type="checkbox" checked={reinforced} onChange={(e) => setReinforced(e.target.checked)} />
            <span>Reinforce the gate post with an aluminum insert, {money(pricing.gatePostInsert)} each</span>
          </label>
        )}
        {/* Repeats the page's main picture next to the controls that change it. */}
        <div className="estimator-preview">
          <FenceDrawing profile={product.profile} height={product.height} color={color} bays={3} gateWidth={gateWidth} frame={product.height + 10} />
        </div>
      </div>

      <div className="estimator-result">
        <h3>{isGate ? plural(quantity, 'privacy gate') : `${number(quantity)} ft of ${product.name.toLowerCase()}`}</h3>
        <ul>
          {result.lines.map((l) => (
            <li key={l.item}>
              <span>{number(l.quantity)} × {l.item.charAt(0).toLowerCase() + l.item.slice(1)}</span>
              {l.amount !== undefined && <span>{money(l.amount)}</span>}
            </li>
          ))}
        </ul>
        <dl>
          <div><dt>Materials</dt><dd>{result.materials === null ? 'On request' : money(result.materials)}</dd></div>
          {result.installation !== null && (
            <div><dt>Installation, ${installationRate(quantity)} a foot</dt><dd>{money(result.installation)}</dd></div>
          )}
          {!total.partial && <div className="total"><dt>Total before tax</dt><dd>{money(total.amount)}</dd></div>}
        </dl>
        <button type="button" className="btn btn-primary" onClick={() => { add(config); setAdded(key) }}>
          {added === key ? 'Added to your quote' : 'Add to quote'}
        </button>
        <p className="estimator-note" role="status">
          {added === key && <>In your list. <Link to="/quote">Review and send</Link>. </>}
          {total.partial && 'Send us the list and we will price the materials. '}
          {hasPrice && color.name !== 'White' && `Shown at the white price. We will confirm ${color.name.toLowerCase()}. `}
          {result.installation !== null && `Installation is $${standardRate} a foot up to ${longRunOver} ft and $${longRunRate} a foot for longer runs. `}
          {isGate ? 'Posts and installation are quoted separately.' : 'Assumes one straight, level run. We confirm the count before you order.'}
        </p>
      </div>
    </div>
  )
}

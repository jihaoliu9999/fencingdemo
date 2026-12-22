import { useId, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import type { Finish, Product } from '../data/products'
import { money, number, plural } from '../lib/format'
import { useQuoteList } from '../lib/quote-list'
import { calculateTakeoff } from '../lib/takeoff'
import { FenceDrawing } from './FenceDrawing'
import { Sample } from './Sample'
import { Segmented } from './Segmented'
import { Stepper } from './Stepper'

interface Props {
  product: Product
  height: number
  finish: Finish
  onHeight: (h: number) => void
  onFinish: (f: Finish) => void
  defaultQuantity?: number
  /** Extra controls placed before the height selector. */
  children?: ReactNode
}

/** Turns a length of fence into a parts list and a sample price. */
export function Estimator({ product, height, finish, onHeight, onFinish, defaultQuantity, children }: Props) {
  const id = useId()
  const isUnit = product.system.type === 'unit'
  const [feet, setFeet] = useState(defaultQuantity ?? 150)
  const [count, setCount] = useState(1)
  const [gates, setGates] = useState(isUnit ? 0 : 1)
  const [installed, setInstalled] = useState(false)
  const [added, setAdded] = useState<string | null>(null)
  const { add } = useQuoteList()

  const quantity = isUnit ? count : feet
  const activeGates = isUnit ? 0 : gates
  const result = calculateTakeoff({ product, height, quantity, gates: activeGates })
  const withInstall = installed && result.installation !== null
  const total = result.materials + (withInstall ? result.installation! : 0)

  const config = [product.slug, height, finish.name, quantity, activeGates, withInstall].join('|')

  return (
    <div className="estimator">
      <div className="estimator-inputs">
        {children}
        <Segmented
          label="Height"
          value={String(height)}
          options={product.heights.map((h) => ({ value: String(h), label: `${h} ft` }))}
          onChange={(v) => onHeight(Number(v))}
        />
        <fieldset className="swatches">
          <legend>Finish: <span>{finish.name}</span></legend>
          {product.finishes.map((f) => (
            <label key={f.name} title={f.name}>
              <input type="radio" name={`${id}finish`} checked={f.name === finish.name} onChange={() => onFinish(f)} />
              <span style={{ background: f.face }} />
              <span className="sr-only">{f.name}</span>
            </label>
          ))}
        </fieldset>
        {isUnit ? (
          <Stepper label="Quantity" value={count} min={1} max={999} onChange={setCount} />
        ) : (
          <>
            <Stepper label="Length" suffix="ft" value={feet} min={10} max={5000} step={10} onChange={setFeet} />
            <Stepper label="Walk gates" value={gates} min={0} max={Math.min(9, Math.floor(feet / 8))} onChange={setGates} />
          </>
        )}
        {product.install && (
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
        {/* Repeats the page's main drawing next to the controls that change it. */}
        <div className="estimator-preview">
          <FenceDrawing
            profile={product.profile}
            height={height}
            finish={finish}
            bays={isUnit ? 1 : 3}
            bayWidth={product.profile === 'drive-gate' ? undefined : isUnit ? 144 : 96}
            frame={Math.max(...product.heights) + 0.6}
          />
        </div>
      </div>

      <div className="estimator-result">
        <h3>{isUnit ? plural(quantity, 'piece') : `${number(quantity)} ft of ${product.name.toLowerCase()}`}</h3>
        <ul>
          {result.lines.map((l) => (
            <li key={l.item}>
              <span>{l.item}</span>
              <span>{number(l.quantity)} {l.quantity === 1 ? l.unit.replace(/s$/, '') : l.unit}</span>
            </li>
          ))}
        </ul>
        <dl>
          <div><dt>Materials</dt><dd>{money(result.materials)}</dd></div>
          {withInstall && <div><dt>Installation</dt><dd>{money(result.installation!)}</dd></div>}
          <div className="total"><dt>Estimate <Sample>Sample price</Sample></dt><dd>{money(total)}</dd></div>
        </dl>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            add({ slug: product.slug, height, finish: finish.name, quantity, gates: activeGates, installed: withInstall })
            setAdded(config)
          }}
        >
          {added === config ? 'Added to your quote' : 'Add to quote'}
        </button>
        <p className="estimator-note" role="status">
          {added === config ? (
            <>In your list. <Link to="/quote">Review and send</Link></>
          ) : (
            'Quantities assume one straight, level run. We confirm them before you order.'
          )}
        </p>
      </div>
    </div>
  )
}

import { useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Field } from '../components/Field'
import { FenceDrawing } from '../components/FenceDrawing'
import { FormDone } from '../components/FormDone'
import { Segmented } from '../components/Segmented'
import { getProduct, products } from '../data/products'
import { site } from '../data/site'
import { focusFirstError } from '../lib/focus'
import { money, number, plural } from '../lib/format'
import { isEmail, isPhone, isZip, submitForm, type Errors } from '../lib/forms'
import { useQuoteList, type QuoteItem } from '../lib/quote-list'
import { useStored } from '../lib/storage'
import { calculateTakeoff, takeoffTotal } from '../lib/takeoff'
import { usePageTitle } from '../lib/use-page'

type Buyer = 'homeowner' | 'trade'

const empty = {
  name: '', email: '', phone: '', zip: '', company: '', projectType: '',
  material: '', length: '', timing: '', details: '',
}
type Values = typeof empty
const isValues = (v: unknown): v is Values =>
  typeof v === 'object' && v !== null && Object.keys(empty).every((k) => typeof (v as Record<string, unknown>)[k] === 'string')

function validate(v: Values, buyer: Buyer, hasItems: boolean) {
  const e: Errors<Values> = {}
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!isEmail(v.email)) e.email = 'Enter an email address like name@example.com.'
  if (v.phone.trim() ? !isPhone(v.phone) : buyer === 'trade') e.phone = 'Enter a 10-digit phone number.'
  if (!isZip(v.zip)) e.zip = 'Enter a 5-digit ZIP code.'
  if (buyer === 'trade' && !v.company.trim()) e.company = 'Enter your company name.'
  if (!hasItems && !v.material) e.material = 'Choose a style, or “Not sure yet”.'
  if (v.length.trim() && !(Number(v.length.replace(/,/g, '')) > 0)) e.length = 'Enter the length in feet as a number.'
  return e
}

export function Quote() {
  usePageTitle('Get a quote')
  const [params, setParams] = useSearchParams()
  const buyer: Buyer = params.get('type') === 'trade' ? 'trade' : 'homeowner'
  const { items, clear } = useQuoteList()
  const [values, setValues] = useStored('fenceaholic.quote-draft', empty, isValues, 'sessionStorage')
  const [errors, setErrors] = useState<Errors<Values>>({})
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<{ reference: string; name: string; count: number } | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const totals = items.map((i) => takeoffTotal(calculateTakeoff(i)))

  const bind = (key: keyof Values) => ({
    value: values[key],
    onChange: (e: { target: { value: string } }) => {
      setValues((v) => ({ ...v, [key]: e.target.value }))
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    },
  })

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (sending) return
    const found = validate(values, buyer, items.length > 0)
    setErrors(found)
    if (Object.keys(found).length) return focusFirstError(form)
    setSending(true)
    const { reference } = await submitForm('quote', { buyer, ...values, items })
    setDone({ reference, name: values.name.trim().split(/\s+/)[0], count: items.length })
    setValues(empty)
    clear()
    setSending(false)
    window.scrollTo(0, 0)
  }

  if (done) {
    return (
      <FormDone
        title={`Thanks, ${done.name}. Your request is in.`}
        reference={done.reference}
        body={`${done.count ? `Your list came through with ${plural(done.count, 'product')}. ` : ''}The next step would be a call or email to confirm measurements, then an itemized quote.`}
      />
    )
  }

  return (
    <div className="wrap form-page">
      <header className="form-head">
        <h1>Get a quote</h1>
        <p className="lede">A rough length and a style are enough. We will confirm everything else with you.</p>
      </header>

      <form ref={form} onSubmit={onSubmit} noValidate>
        <Segmented
          label="I am a"
          value={buyer}
          options={[
            { value: 'homeowner', label: 'Homeowner' },
            { value: 'trade', label: 'Contractor or business' },
          ]}
          onChange={(v) => {
            setErrors({})
            setParams(v === 'trade' ? { type: 'trade' } : {}, { replace: true, preventScrollReset: true })
          }}
        />

        <h2>The project</h2>
        <div className="fields">
          <Field name="material" label="Fence style" optional={items.length > 0} error={errors.material} hint={items.length > 0 ? 'Already covered by your list. Add another if you need to.' : undefined}>
            {(p) => (
              <select {...p} {...bind('material')}>
                <option value="">Choose one</option>
                {products.map((p) => <option key={p.slug}>{p.name}</option>)}
                <option>Not sure yet</option>
              </select>
            )}
          </Field>
          <Field name="length" label="Approximate length, in feet" optional error={errors.length}>
            {(p) => <input {...p} {...bind('length')} inputMode="numeric" placeholder="150" />}
          </Field>
          <Field name="projectType" label={buyer === 'trade' ? 'Order type' : 'Service'} optional>
            {(p) => (
              <select {...p} {...bind('projectType')}>
                <option value="">Choose one</option>
                {(buyer === 'trade'
                  ? ['Single job', 'Repeat supply', 'Development or multi-lot', 'Commercial site']
                  : ['Materials only', 'Materials and installation', 'Repair or replacement', 'Not sure yet']
                ).map((o) => <option key={o}>{o}</option>)}
              </select>
            )}
          </Field>
          <Field name="timing" label="Timing" optional>
            {(p) => (
              <select {...p} {...bind('timing')}>
                <option value="">Choose one</option>
                {['As soon as possible', 'Within a month', 'One to three months', 'Just planning'].map((o) => <option key={o}>{o}</option>)}
              </select>
            )}
          </Field>
          <Field name="details" label="Anything else" optional wide hint="Slope, gates, an old fence to remove, HOA rules.">
            {(p) => <textarea {...p} {...bind('details')} rows={4} />}
          </Field>
        </div>

        <h2>Your details</h2>
        <div className="fields">
          {buyer === 'trade' && (
            <Field name="company" label="Company" error={errors.company} wide>
              {(p) => <input {...p} {...bind('company')} autoComplete="organization" />}
            </Field>
          )}
          <Field name="name" label="Name" error={errors.name}>
            {(p) => <input {...p} {...bind('name')} autoComplete="name" />}
          </Field>
          <Field name="zip" label="Project ZIP code" error={errors.zip}>
            {(p) => <input {...p} {...bind('zip')} autoComplete="postal-code" inputMode="numeric" />}
          </Field>
          <Field name="email" label="Email" error={errors.email}>
            {(p) => <input {...p} {...bind('email')} type="email" autoComplete="email" />}
          </Field>
          <Field name="phone" label="Phone" optional={buyer === 'homeowner'} error={errors.phone}>
            {(p) => <input {...p} {...bind('phone')} type="tel" autoComplete="tel" />}
          </Field>
        </div>

        <button type="submit" className="btn btn-primary btn-wide" aria-disabled={sending}>
          {sending ? 'Sending…' : 'Send request'}
        </button>
        <p className="form-note">This is a prototype, so this form does not send yet. To reach us now, call {site.phone.label}.</p>
      </form>

      <aside className="quote-list" aria-label="Your quote list">
        <h2>Your list</h2>
        {items.length === 0 ? (
          <div className="quote-list-empty">
            <p>No products yet. Work out a run on any product page and add it here, or just fill in the form.</p>
            <Link to="/products" className="text-link">Browse products</Link>
          </div>
        ) : (
          <>
            <ul>{items.map((i) => <QuoteLine key={i.id} item={i} />)}</ul>
            <p className="quote-list-total">
              <span>Total before tax</span>
              <strong>{money(totals.reduce((sum, t) => sum + t.amount, 0))}</strong>
            </p>
            {totals.some((t) => t.partial) && <p className="form-note">Does not include materials priced on request.</p>}
            <Link to="/products" className="text-link">Add another product</Link>
          </>
        )}
        <div className="quote-list-help">
          <p>Would you rather talk it through?</p>
          <p><a href={site.phone.href}>{site.phone.label}</a></p>
        </div>
      </aside>
    </div>
  )
}

function QuoteLine({ item }: { item: QuoteItem }) {
  const { remove } = useQuoteList()
  const p = getProduct(item.slug)!
  const color = p.colors.find((c) => c.name === item.color) ?? p.colors[0]
  const total = takeoffTotal(calculateTakeoff(item, p))
  const details = [
    p.kind === 'gate' ? `${plural(item.quantity, 'gate')}, ${item.gateWidth} ft wide` : `${number(item.quantity)} ft`,
    color.name.toLowerCase(),
    item.gates > 0 && `${plural(item.gates, 'gate')} at ${item.gateWidth} ft`,
    item.reinforced && 'reinforced gate post',
  ].filter(Boolean)
  return (
    <li>
      <FenceDrawing profile={p.profile} height={p.height} color={color} gateWidth={item.gateWidth} />
      <div>
        <Link to={`/products/${p.slug}`}>{p.name}</Link>
        <p>{details.join(', ')}. {item.installed ? 'Installed' : 'Materials only'}.</p>
        <button type="button" className="text-link" onClick={() => remove(item.id)} aria-label={`Remove ${p.name}`}>Remove</button>
      </div>
      <strong>{total.partial ? (total.amount ? <>{money(total.amount)}<small>plus materials</small></> : 'On request') : money(total.amount)}</strong>
    </li>
  )
}

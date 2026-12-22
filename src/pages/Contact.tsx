import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { Field } from '../components/Field'
import { FormDone } from '../components/FormDone'
import { Sample } from '../components/Sample'
import { site } from '../data/site'
import { focusFirstError } from '../lib/focus'
import { isEmail, submitForm, type Errors } from '../lib/forms'
import { useStored } from '../lib/storage'
import { usePageTitle } from '../lib/use-page'

const empty = { name: '', email: '', topic: '', message: '' }
type Values = typeof empty
const isValues = (v: unknown): v is Values =>
  typeof v === 'object' && v !== null && Object.keys(empty).every((k) => typeof (v as Record<string, unknown>)[k] === 'string')

export function Contact() {
  usePageTitle('Contact')
  const [values, setValues] = useStored('fenceaholic.contact-draft', empty, isValues, 'sessionStorage')
  const [errors, setErrors] = useState<Errors<Values>>({})
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<{ reference: string; name: string } | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const s = site.sample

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
    const found: Errors<Values> = {}
    if (!values.name.trim()) found.name = 'Enter your name.'
    if (!isEmail(values.email)) found.email = 'Enter an email address like name@example.com.'
    if (values.message.trim().length < 10) found.message = 'Tell us a little more, at least 10 characters.'
    setErrors(found)
    if (Object.keys(found).length) return focusFirstError(form)
    setSending(true)
    const { reference } = await submitForm('contact', values)
    setDone({ reference, name: values.name.trim().split(/\s+/)[0] })
    setValues(empty)
    setSending(false)
    window.scrollTo(0, 0)
  }

  if (done) {
    return <FormDone title={`Thanks, ${done.name}. We have your message.`} reference={done.reference} body={`On the live site, someone would reply within ${s.responseTime}.`} />
  }

  return (
    <div className="wrap form-page">
      <header className="form-head">
        <h1>Contact us</h1>
        <p className="lede">Ask about a product, an order or an installation. For pricing, the <Link to="/quote">quote form</Link> is quicker.</p>
      </header>

      <form ref={form} onSubmit={onSubmit} noValidate>
        <div className="fields">
          <Field name="name" label="Name" error={errors.name}>
            {(p) => <input {...p} {...bind('name')} autoComplete="name" />}
          </Field>
          <Field name="email" label="Email" error={errors.email}>
            {(p) => <input {...p} {...bind('email')} type="email" autoComplete="email" />}
          </Field>
          <Field name="topic" label="Topic" optional wide>
            {(p) => (
              <select {...p} {...bind('topic')}>
                <option value="">Choose one</option>
                {['Residential installation', 'Buying materials', 'Trade account', 'An existing order', 'Something else'].map((o) => <option key={o}>{o}</option>)}
              </select>
            )}
          </Field>
          <Field name="message" label="Message" error={errors.message} wide>
            {(p) => <textarea {...p} {...bind('message')} rows={6} />}
          </Field>
        </div>
        <button type="submit" className="btn btn-primary btn-wide" aria-disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
        <p className="form-note">This is a prototype, so this form does not send yet. To reach us now, call {site.phone.label}.</p>
      </form>

      <aside className="contact-card">
        <h2>Reach us directly</h2>
        <dl>
          <div><dt>Phone</dt><dd><a href={site.phone.href}>{site.phone.label}</a></dd></div>
          <div><dt>Homeowners</dt><dd><a href={`mailto:${s.email}`}>{s.email}</a></dd></div>
          <div><dt>Trade</dt><dd><a href={`mailto:${s.tradeEmail}`}>{s.tradeEmail}</a></dd></div>
          {s.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}
        </dl>
        <p><Sample>Sample email and hours</Sample></p>
      </aside>
    </div>
  )
}

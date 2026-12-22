import { useEffect, useRef } from 'react'
import { Link } from 'react-router'

export function FormDone({ title, body, reference }: { title: string; body: string; reference: string }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus({ preventScroll: true }), [])
  return (
    <div className="wrap form-done">
      <h1 ref={heading} tabIndex={-1}>{title}</h1>
      <p className="lede">{body}</p>
      <p className="form-done-ref">Reference <strong>{reference}</strong></p>
      <p className="form-note">Prototype only: this request was not sent or stored anywhere.</p>
      <div className="actions">
        <Link to="/products" className="btn btn-primary">Browse products</Link>
        <Link to="/" className="btn btn-outline">Back to home</Link>
      </div>
    </div>
  )
}

import type { ReactNode } from 'react'

export function CtaBand({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <section className="cta-band">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <div className="actions">{children}</div>
      </div>
    </section>
  )
}

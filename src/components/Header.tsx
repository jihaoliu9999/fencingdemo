import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { nav } from '../data/site'
import { useQuoteList } from '../lib/quote-list'
import { Logo } from './Logo'

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { items } = useQuoteList()
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const wide = window.matchMedia('(min-width: 900px)')
    const onWide = () => wide.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    document.body.classList.add('menu-open')
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
      document.body.classList.remove('menu-open')
    }
  }, [open])

  return (
    <>
      <p className="draft-bar">Prototype for review. Email, hours and service area are samples, and the forms do not send yet.</p>
      <header className="site-header" data-open={open}>
        <div className="wrap header-row">
          <Link to="/" className="logo-link" aria-label="McLean Cornerstone Fencing home">
            <Logo />
          </Link>
          <nav id="site-nav" className="site-nav" aria-label="Main">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <Link to="/quote" className="btn btn-primary btn-small header-cta">
            <span className="cta-full">Get a quote</span>
            <span className="cta-short">Quote</span>
            {items.length > 0 && (
              <span className="count" aria-label={`, ${items.length} in your list`}>
                {items.length}
              </span>
            )}
          </Link>
          <button
            ref={toggle}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
    </>
  )
}

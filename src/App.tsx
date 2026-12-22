import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { QuoteListProvider } from './lib/quote-list'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Credits } from './pages/Credits'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { ProductDetail } from './pages/ProductDetail'
import { Products } from './pages/Products'
import { Quote } from './pages/Quote'
import { Residential } from './pages/Residential'
import { Wholesale } from './pages/Wholesale'

export function App() {
  const { pathname, hash } = useLocation()
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)

  // New page: start at the top and hand focus to the content for keyboard and screen reader users.
  useEffect(() => {
    if (first.current) {
      first.current = false
      if (!hash) return
    }
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) {
      target.scrollIntoView()
      return
    }
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname, hash])

  return (
    <QuoteListProvider>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus() }}>
        Skip to content
      </a>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="residential" element={<Residential />} />
          <Route path="wholesale" element={<Wholesale />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:slug" element={<ProductDetail />} />
          <Route path="about" element={<About />} />
          <Route path="quote" element={<Quote />} />
          <Route path="contact" element={<Contact />} />
          <Route path="credits" element={<Credits />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </QuoteListProvider>
  )
}

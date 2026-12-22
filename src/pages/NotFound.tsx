import { Link } from 'react-router'
import { usePageTitle } from '../lib/use-page'

export function NotFound() {
  usePageTitle('Page not found')
  return (
    <div className="wrap form-done">
      <h1>There is a gap in the fence here.</h1>
      <p className="lede">We could not find that page. It may have moved.</p>
      <div className="actions">
        <Link to="/products" className="btn btn-primary">Browse products</Link>
        <Link to="/" className="btn btn-outline">Back to home</Link>
      </div>
    </div>
  )
}

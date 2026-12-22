import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router'
import '@fontsource-variable/archivo/wdth.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/pages.css'
import { App } from './App'

// The embedded review build runs in a sandboxed frame that has no URL of its own.
const embedded = import.meta.env.MODE === 'embed'
const app = <App />

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {embedded ? <MemoryRouter>{app}</MemoryRouter> : <BrowserRouter basename={import.meta.env.BASE_URL}>{app}</BrowserRouter>}
  </StrictMode>,
)

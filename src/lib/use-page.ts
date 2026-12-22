import { useEffect } from 'react'
import { site } from '../data/site'

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : `${site.name} | Fence supply and installation in ${site.region}`
  }, [title])
}

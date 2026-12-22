import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { getProduct } from '../data/products'
import { useStored } from './storage'

export interface QuoteItem {
  id: string
  slug: string
  height: number
  finish: string
  quantity: number
  gates: number
  installed: boolean
}

interface QuoteList {
  items: QuoteItem[]
  add: (item: Omit<QuoteItem, 'id'>) => void
  remove: (id: string) => void
  clear: () => void
}

const Context = createContext<QuoteList | null>(null)

const isItems = (value: unknown): value is QuoteItem[] =>
  Array.isArray(value) && value.every((i) => i && typeof i.id === 'string' && Boolean(getProduct(i.slug)))

const lineId = (i: Omit<QuoteItem, 'id'>) => [i.slug, i.height, i.finish, i.installed].join('|')

export function QuoteListProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useStored<QuoteItem[]>('fenceaholic.quote-list', [], isItems)

  const value = useMemo<QuoteList>(
    () => ({
      items,
      // Adding the same configuration again updates it rather than duplicating the line.
      add: (item) => {
        const id = lineId(item)
        setItems((prev) =>
          prev.some((p) => p.id === id)
            ? prev.map((p) => (p.id === id ? { ...item, id } : p))
            : [...prev, { ...item, id }],
        )
      },
      remove: (id) => setItems((prev) => prev.filter((p) => p.id !== id)),
      clear: () => setItems([]),
    }),
    [items, setItems],
  )
  return <Context.Provider value={value}>{children}</Context.Provider>
}

export function useQuoteList() {
  const value = useContext(Context)
  if (!value) throw new Error('useQuoteList must be used inside QuoteListProvider')
  return value
}

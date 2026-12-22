/**
 * Mock form backend. Nothing leaves the browser.
 *
 * To go live, replace the body of `submitForm` with a request to a real
 * endpoint. Pages only depend on this signature.
 */
export type FormKind = 'quote' | 'contact'

export interface SubmitResult {
  reference: string
}

export async function submitForm(kind: FormKind, payload: unknown): Promise<SubmitResult> {
  await new Promise((resolve) => setTimeout(resolve, 700))
  const reference = `${kind === 'quote' ? 'Q' : 'C'}-${Math.floor(10000 + Math.random() * 90000)}`
  if (import.meta.env.DEV) console.info(`[mock ${kind}]`, reference, payload)
  return { reference }
}

export type Errors<T> = Partial<Record<keyof T, string>>

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
export const isPhone = (v: string) => /^1?\d{10}$/.test(v.replace(/\D/g, ''))
export const isZip = (v: string) => /^\d{5}(-\d{4})?$/.test(v.trim())

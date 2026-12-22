import type { RefObject } from 'react'

/** After a failed submit, move to the first field that needs attention. */
export function focusFirstError(form: RefObject<HTMLFormElement | null>) {
  requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
}

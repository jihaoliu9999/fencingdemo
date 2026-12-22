import { useId, type ReactNode } from 'react'

interface ControlProps {
  id: string
  name: string
  'aria-invalid': boolean | undefined
  'aria-describedby': string | undefined
  'aria-required': boolean | undefined
}

interface Props {
  name: string
  label: string
  error?: string
  hint?: string
  optional?: boolean
  wide?: boolean
  children: (props: ControlProps) => ReactNode
}

/** Label, hint and error wiring shared by every form control. */
export function Field({ name, label, error, hint, optional, wide, children }: Props) {
  const id = useId()
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ')
  return (
    <div className="field" data-wide={wide} data-error={Boolean(error)}>
      <label htmlFor={id}>
        {label} {optional && <span>Optional</span>}
      </label>
      {children({
        id,
        name,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': described || undefined,
        'aria-required': optional ? undefined : true,
      })}
      {hint && <p id={`${id}-hint`} className="field-hint">{hint}</p>}
      {error && <p id={`${id}-error`} className="field-error">{error}</p>}
    </div>
  )
}

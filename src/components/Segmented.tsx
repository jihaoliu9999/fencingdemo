import { useId } from 'react'

interface Props<T extends string> {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
  hideLabel?: boolean
}

export function Segmented<T extends string>({ label, value, options, onChange, hideLabel }: Props<T>) {
  const name = useId()
  return (
    <fieldset className="segmented">
      <legend className={hideLabel ? 'sr-only' : undefined}>{label}</legend>
      <div>
        {options.map((o) => (
          <label key={o.value}>
            <input type="radio" name={name} value={o.value} checked={o.value === value} onChange={() => onChange(o.value)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

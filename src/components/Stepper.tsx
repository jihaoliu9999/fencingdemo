import { useEffect, useId, useState } from 'react'

interface Props {
  label: string
  value: number
  min: number
  max: number
  step?: number
  suffix?: string
  onChange: (value: number) => void
}

export function Stepper({ label, value, min, max, step = 1, suffix, onChange }: Props) {
  const id = useId()
  // Hold the raw text while typing so the field can be cleared; commit valid numbers only.
  const [text, setText] = useState(String(value))
  useEffect(() => setText(String(value)), [value])
  const clamp = (n: number) => Math.min(max, Math.max(min, Math.round(n)))

  useEffect(() => {
    if (value > max) onChange(max)
  }, [max, value, onChange])

  return (
    <div className="stepper">
      <label htmlFor={id}>{label}</label>
      <div>
        <button type="button" aria-label={`Less ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(clamp(value - step))}>−</button>
        <input
          id={id}
          inputMode="numeric"
          value={text}
          onChange={(e) => {
            const raw = e.target.value.replace(/\D/g, '')
            setText(raw)
            const n = Number(raw)
            if (raw && n >= min && n <= max) onChange(n)
          }}
          onBlur={() => {
            const n = clamp(text ? Number(text) : value)
            onChange(n)
            setText(String(n))
          }}
        />
        {suffix && <span>{suffix}</span>}
        <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(clamp(value + step))}>+</button>
      </div>
    </div>
  )
}

import { photos, type PhotoKey } from '../data/photos'

interface Props {
  name: PhotoKey
  sizes: string
  className?: string
  /** CSS object-position, for when the crop would lose the fence. */
  focus?: string
  priority?: boolean
}

const base = import.meta.env.BASE_URL

export function Photo({ name, sizes, className, focus, priority }: Props) {
  const p = photos[name]
  return (
    <img
      className={className}
      src={`${base}images/${name}.webp`}
      srcSet={`${base}images/${name}-640.webp 640w, ${base}images/${name}.webp ${p.width}w`}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={p.alt}
      style={focus ? { objectPosition: focus } : undefined}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  )
}

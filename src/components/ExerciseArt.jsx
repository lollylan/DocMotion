import { Sparkles } from 'lucide-react'

// Alle Übungsbilder; Vite hängt einen Inhalts-Hash an, der Service Worker cacht sie dauerhaft.
const images = import.meta.glob('../assets/exercises/*.webp', { eager: true, import: 'default' })

const slug = (id = '') =>
  id.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')

/**
 * Illustration einer Übung. Eigene Übungen ohne Bild bekommen eine neutrale Kachel.
 * Die Größe kommt über className (z. B. "w-28 h-28").
 * @param {{ id: string, name?: string, className?: string, rounded?: string }} props
 */
export default function ExerciseArt({ id, name, className = '', rounded = 'rounded-2xl' }) {
  const src = images[`../assets/exercises/${slug(id)}.webp`]
  // Die Bilder sind freigestellt; die Kachel nimmt die Flächenfarbe des jeweiligen Modus an.
  const base = `flex-shrink-0 select-none bg-surface-2 ${rounded} ${className}`

  if (!src) {
    return (
      <div className={`${base} flex items-center justify-center text-accent-text`} role="img" aria-label={name}>
        <Sparkles className="w-1/2 h-1/2" strokeWidth={1.5} aria-hidden="true" />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={name ? `Illustration: ${name}` : ''}
      width={512}
      height={512}
      decoding="async"
      draggable={false}
      className={`${base} object-cover`}
    />
  )
}

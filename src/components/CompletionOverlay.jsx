import ExerciseArt from './ExerciseArt'
import { useEffect, useState } from 'react'
import useStore from '../store/useStore'

const MOTIVATIONS = [
  'Großartig! Du bist unaufhaltsam!',
  'Bewegt! Dein Körper dankt dir!',
  'Das war stark! Weiter so!',
  'Ausgezeichnet! Du machst das fantastisch!',
  'Power! So sieht Erfolg aus!',
  'Perfekt! Jede Bewegung zählt!',
  'Klasse! Du wirst jeden Tag besser!',
  'Wow! Das war richtig gut!',
  'Stark! Dein Körper wird es morgen spüren – positiv!',
]

export default function CompletionOverlay() {
  const { lastCompletedExercise, dismissCompletion } = useStore()
  const [message] = useState(() => MOTIVATIONS[Math.floor(Math.random() * MOTIVATIONS.length)])
  const [showPoints, setShowPoints] = useState(false)

  useEffect(() => {
    // Punkte-Animation mit leichter Verzögerung
    const t = setTimeout(() => setShowPoints(true), 300)
    return () => clearTimeout(t)
  }, [])

  const points = lastCompletedExercise?.points || 0

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Übung abgeschlossen"
      className="fixed inset-0 z-50 bg-canvas flex flex-col items-center justify-center px-6"
    >
      {/* Check-Icon */}
      <div
        className="w-24 h-24 rounded-full flex items-center justify-center mb-6 animate-scale-in bg-accent text-accent-ink"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-14 h-14"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
      </div>

      {/* Übungsinfo */}
      <div className="text-center mb-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
        <ExerciseArt id={lastCompletedExercise?.id} name={lastCompletedExercise?.name} className="w-28 h-28 mx-auto mb-4" />
        <h2 className="font-display text-3xl lg:text-5xl text-ink mb-1 lg:mb-2">{lastCompletedExercise?.name}</h2>
        <p className="text-ink/60 text-sm lg:text-base">abgeschlossen!</p>
      </div>

      {/* Punkte-Anzeige */}
      <div
        className={`transition-all duration-500 ${showPoints ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      >
        <div
          className="flex items-baseline gap-2 px-6 py-3 rounded-2xl mb-6 bg-accent/10 border border-accent/30"
        >
          <span className="font-display text-4xl tabular-nums text-accent-text">+{points}</span>
          <span className="text-accent-text/80 font-medium">Punkte</span>
        </div>
      </div>

      {/* Motivations-Nachricht */}
      <p
        className="text-ink/70 text-center text-sm lg:text-base px-4 mb-8 animate-slide-up"
        style={{ animationDelay: '200ms' }}
      >
        {message}
      </p>

      {/* Weiter-Button */}
      <button
        onClick={dismissCompletion}
        autoFocus
        className="w-full max-w-xs py-4 rounded-2xl font-bold text-accent-ink bg-accent hover:opacity-90 transition-opacity btn-tap text-sm animate-slide-up"
        style={{ animationDelay: '300ms' }}
      >
        Weiter
      </button>
    </div>
  )
}

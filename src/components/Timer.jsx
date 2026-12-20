import ExerciseArt from './ExerciseArt'
import { X, Play, Pause } from 'lucide-react'
import { useEffect } from 'react'
import useStore from '../store/useStore'
import { useTimer } from '../hooks/useTimer'

export default function Timer() {
  const { currentExercise, completeExercise, cancelTimer } = useStore()
  const duration = currentExercise?.duration || 30

  const { timeLeft, isRunning, isPaused, progress, isLastSeconds, start, pause, resume, stop } =
    useTimer(duration)

  // Timer automatisch starten
  useEffect(() => {
    start(completeExercise)
    return stop
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleCancel = () => {
    stop()
    cancelTimer()
  }

  // Tastatur: Leertaste = Pause/Weiter, Esc = Abbrechen
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        handleCancel()
      } else if (e.key === ' ' && !e.target.closest?.('button')) {
        // Auf einem fokussierten Button löst die Leertaste ohnehin dessen Klick aus
        e.preventDefault()
        if (isPaused) resume()
        else pause()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused])

  const circumference = 2 * Math.PI * 54
  const strokeOffset = circumference * (1 - progress)
  const instructions = currentExercise?.instructions || []

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Timer: ${currentExercise?.name}`}
      className="fixed inset-0 z-50 bg-[#0f1117] overflow-y-auto"
    >
      <div className="mx-auto w-full max-w-[480px] lg:max-w-[1040px] min-h-full flex flex-col px-6 lg:px-10 py-12 lg:py-10">
        {/* Header */}
        <div className="w-full flex items-center justify-between">
          <button
            onClick={handleCancel}
            className="h-10 min-w-10 px-3 rounded-full bg-white/5 flex items-center justify-center gap-2 text-white/60 hover:text-white hover:bg-white/10 transition-colors btn-tap"
            aria-label="Abbrechen"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span className="hidden lg:inline text-sm">Abbrechen</span>
            <kbd className="hidden lg:inline kbd">Esc</kbd>
          </button>
          <div className="text-center lg:hidden">
            <p className="text-white/50 text-xs uppercase tracking-wider">Aktuell</p>
            <p className="text-white font-semibold text-sm">{currentExercise?.name}</p>
          </div>
          <div className="w-10" />
        </div>

        {/* Handy: alles untereinander. Desktop: Übung links, Countdown rechts. */}
        <div className="flex-1 flex flex-col justify-between gap-8 pt-8 lg:pt-0 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(320px,400px)] lg:gap-16 lg:items-center">
          {/* Übung */}
          <div className="flex flex-col items-center lg:items-start gap-4">
            <ExerciseArt
              id={currentExercise?.id}
              name={currentExercise?.name}
              rounded="rounded-3xl"
              className="w-44 h-44 lg:w-64 lg:h-64 animate-fade-in"
            />
            <h2 className="hidden lg:block font-display text-5xl text-white leading-tight">
              {currentExercise?.name}
            </h2>
            <p className="text-white/60 text-sm lg:text-lg text-center lg:text-left px-4 lg:px-0 max-w-[52ch]">
              {currentExercise?.description}
            </p>
            {instructions.length > 0 && (
              <ol className="hidden lg:block space-y-3 mt-2 max-w-[52ch]">
                {instructions.map((step, i) => (
                  <li key={i} className="flex gap-3 text-base text-white/75 leading-relaxed">
                    <span className="flex-shrink-0 w-6 h-6 mt-0.5 rounded-full bg-white/10 flex items-center justify-center text-xs text-white/60 font-bold">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>

          {/* Countdown */}
          <div className="flex flex-col items-center gap-8 lg:gap-10">
            <div className="relative flex items-center justify-center">
              <svg
                viewBox="0 0 120 120"
                className="w-40 h-40 lg:w-80 lg:h-80"
                style={{ transform: 'rotate(-90deg)' }}
                aria-hidden="true"
              >
                <circle cx="60" cy="60" r="54" fill="none" stroke="#1e2433" strokeWidth="8" />
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke={isLastSeconds ? '#f87171' : 'url(#timerGrad)'}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                  style={{ transition: 'stroke-dashoffset 0.9s linear, stroke 0.3s ease' }}
                />
                <defs>
                  <linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#4ade80" />
                    <stop offset="100%" stopColor="#a3e635" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                  role="timer"
                  aria-live="off"
                  className={`font-display text-5xl lg:text-8xl tabular-nums leading-none transition-colors ${
                    isLastSeconds ? 'text-accent-red animate-pulse' : 'text-white'
                  }`}
                >
                  {timeLeft}
                </span>
                <span className="hidden lg:block text-white/50 text-sm mt-2">
                  {isPaused ? 'pausiert' : `von ${duration} Sekunden`}
                </span>
              </div>
            </div>

            {/* Fortschrittsbalken – nur Handy, am Desktop trägt der große Ring */}
            <div className="w-full lg:hidden">
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ease-linear ${
                    isLastSeconds
                      ? 'bg-accent-red'
                      : 'bg-gradient-to-r from-accent-green to-accent-lime'
                  }`}
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-white/50 text-xs">0s</span>
                <span className="text-white/50 text-xs">{duration}s</span>
              </div>
            </div>

            {/* Pause / Weiter */}
            <button
              onClick={isPaused ? resume : pause}
              className={`w-full py-4 rounded-2xl font-bold text-sm transition-colors btn-tap flex items-center justify-center gap-3 ${
                isPaused
                  ? 'bg-gradient-to-r from-accent-green to-accent-lime text-black shadow-lg shadow-green-500/20'
                  : 'bg-bg-card-2 text-white/80 hover:bg-white/10'
              }`}
            >
              {isPaused ? <Play className="w-4 h-4" fill="currentColor" aria-hidden="true" /> : <Pause className="w-4 h-4" fill="currentColor" aria-hidden="true" />}
              <span>{isPaused ? 'Weiter' : 'Pause'}</span>
              <kbd className={`hidden lg:inline kbd ${isPaused ? 'kbd-on-accent' : ''}`}>Leertaste</kbd>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

import { Trophy } from 'lucide-react'
/**
 * SVG-Fortschrittsring für das Tagesziel
 * @param {{ progress: number, points: number, goal: number, goalReached: boolean }} props
 */
export default function ProgressRing({ progress, points, goal, goalReached }) {
  const size = 200
  const strokeWidth = 14
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - Math.min(progress, 1))

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: 'rotate(-90deg)' }}
        aria-hidden="true"
      >
        {/* Hintergrundring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgb(var(--track))"
          strokeWidth={strokeWidth}
        />
        {/* Fortschrittsring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgb(var(--accent))"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.6s ease-out' }}
        />
      </svg>

      {/* Inhalt in der Mitte */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {goalReached ? (
          <>
            <Trophy className="w-10 h-10 mb-2 text-accent-text" strokeWidth={1.75} aria-hidden="true" />
            <span className="text-accent-text font-bold text-sm tracking-wide">Ziel erreicht!</span>
          </>
        ) : (
          <>
            <span
              className="font-display text-5xl leading-none tabular-nums text-accent-text"
            >
              {points}
            </span>
            <span className="text-ink/60 text-sm mt-1">
              / {goal} Pkt.
            </span>
          </>
        )}
      </div>
    </div>
  )
}

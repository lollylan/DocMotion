import { Flame } from 'lucide-react'
/**
 * Streak-Anzeige mit Feuer-Emoji und Animations-Effekt
 * @param {{ streak: number }} props
 */
export default function StreakBadge({ streak }) {
  const isActive = streak > 0
  const isHot = streak >= 3

  return (
    <div
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
        isActive
          ? 'bg-cardio/15 border border-cardio/30'
          : 'bg-ink/5 border border-ink/10'
      }`}
    >
      <Flame
        className={`w-5 h-5 ${isActive ? 'text-cardio' : 'text-ink/60'}`}
        fill={isActive ? 'currentColor' : 'none'}
        aria-hidden="true"
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-bold text-sm tabular-nums ${
            isActive ? 'text-cardio' : 'text-ink/60'
          }`}
        >
          {streak}
        </span>
        <span className="text-[11px] text-ink/60">
          {streak === 1 ? 'Tag' : 'Tage'}
        </span>
      </div>
    </div>
  )
}

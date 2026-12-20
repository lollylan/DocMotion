import ExerciseArt from './ExerciseArt'
import { Star, Medal, Flame, Trophy } from 'lucide-react'
import { useStats } from '../hooks/useStats'
import useStore from '../store/useStore'
import { getCurrentMonthDays, getCurrentMonthName, formatDuration } from '../utils/dateHelpers'

export default function StatsView() {
  const { weekData, maxWeekPoints, totalPoints, totalMoves, currentStreak, longestStreak, favoriteExercise } = useStats()
  const { days } = useStore()

  const monthDays = getCurrentMonthDays()
  const monthName = getCurrentMonthName()

  // Max-Punkte für Heatmap-Skalierung
  const heatmapMax = Math.max(...Object.values(days).map((d) => d.points || 0), 1)

  const getHeatColor = (dateStr) => {
    if (!dateStr) return 'transparent'
    const pts = days[dateStr]?.points || 0
    if (pts === 0) return 'rgb(var(--track))'
    const intensity = Math.min(pts / Math.max(heatmapMax, 30), 1)
    if (intensity < 0.33) return 'rgb(var(--heat-1))'
    if (intensity < 0.66) return 'rgb(var(--heat-2))'
    return 'rgb(var(--heat-3))'
  }

  return (
    <div className="flex flex-col pb-24 md:pb-12 min-h-screen px-5">
      {/* Header */}
      <div className="pt-12 md:pt-10 pb-6">
        <h1 className="font-display text-2xl lg:text-3xl text-ink">Statistiken</h1>
        <p className="text-ink/60 text-xs lg:text-sm mt-0.5">Dein Fortschritt auf einen Blick</p>
      </div>

      {/* Gesamt-Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-6">
        <StatCard icon={Star} label="Gesamtpunkte" value={totalPoints} />
        <StatCard icon={Medal} label="Gesamte Moves" value={totalMoves} />
        <StatCard icon={Flame} label="Akt. Streak" value={`${currentStreak}d`} accent />
        <StatCard icon={Trophy} label="Längster Streak" value={`${longestStreak}d`} />
      </div>

      {/* Lieblingsübung */}
      {favoriteExercise && (
        <div className="bg-surface rounded-2xl p-4 mb-6 flex items-center gap-3">
          <ExerciseArt id={favoriteExercise.id} rounded="rounded-xl" className="w-14 h-14" />
          <div>
            <p className="text-ink/60 text-xs uppercase tracking-wide">Lieblingsübung</p>
            <p className="text-ink font-semibold">{favoriteExercise.name}</p>
            <p className="text-accent-text text-xs">{favoriteExercise.count}× abgeschlossen</p>
          </div>
        </div>
      )}

      <div className="lg:grid lg:grid-cols-2 lg:gap-6 lg:items-stretch">
      {/* Wochendiagramm */}
      <div className="bg-surface rounded-2xl p-4 lg:p-6 mb-6 flex flex-col">
        <h2 className="text-ink/70 text-sm font-semibold mb-4">Letzte 7 Tage</h2>
        <div className="flex gap-2 lg:gap-4 h-28 lg:h-auto lg:flex-1 lg:min-h-[14rem]">
          {weekData.map((day) => {
            const heightPct = maxWeekPoints > 0 ? (day.points / maxWeekPoints) * 100 : 0
            return (
              <div key={day.date} className="flex-1 flex flex-col items-center gap-1.5 min-w-0">
                <span className="text-ink/60 text-[11px] lg:text-xs tabular-nums h-3 lg:h-4">
                  {day.points > 0 ? day.points : ''}
                </span>
                <div className="w-full flex-1 flex items-end">
                  <div
                    className={`w-full rounded-t-lg transition-[height] duration-700 ${
                      day.isToday && day.points > 0
                        ? 'bg-accent'
                        : 'bg-surface-2'
                    }`}
                    style={{ height: day.points > 0 ? `${Math.max(heightPct, 8)}%` : '4px' }}
                  />
                </div>
                <span className={`text-[11px] lg:text-xs ${day.isToday ? 'text-accent-text font-bold' : 'text-ink/60'}`}>
                  {day.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Kalender-Heatmap */}
      <div className="bg-surface rounded-2xl p-4 lg:p-6 mb-6">
        <h2 className="text-ink/70 text-sm font-semibold mb-4 capitalize">{monthName}</h2>
        {/* Wochentag-Labels */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((d) => (
            <div key={d} className="text-center text-[11px] lg:text-xs text-ink/60">{d}</div>
          ))}
        </div>
        {/* Heatmap-Zellen */}
        <div className="grid grid-cols-7 gap-1">
          {monthDays.map((dateStr, i) => (
            <div
              key={i}
              title={dateStr ? `${dateStr}: ${days[dateStr]?.points || 0} Pkt.` : ''}
              className="aspect-square lg:aspect-[3/2] rounded-sm lg:rounded-md"
              style={{ backgroundColor: getHeatColor(dateStr) }}
            />
          ))}
        </div>
        {/* Legende */}
        <div className="flex items-center gap-1.5 mt-3 justify-end">
          <span className="text-[11px] lg:text-xs text-ink/60">Weniger</span>
          {['rgb(var(--track))', 'rgb(var(--heat-1))', 'rgb(var(--heat-2))', 'rgb(var(--heat-3))'].map((c) => (
            <div key={c} className="w-3 h-3 rounded-sm" style={{ backgroundColor: c }} />
          ))}
          <span className="text-[11px] lg:text-xs text-ink/60">Mehr</span>
        </div>
      </div>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <div className="bg-surface rounded-2xl p-4 lg:p-5">
      <Icon className={`w-6 h-6 mb-3 ${accent ? 'text-accent-text' : 'text-ink/60'}`} strokeWidth={1.75} aria-hidden="true" />
      <p className="text-ink/60 text-xs uppercase tracking-wide mb-1">{label}</p>
      <p className={`font-display text-2xl tabular-nums ${accent ? 'text-accent-text' : 'text-ink'}`}>
        {value}
      </p>
    </div>
  )
}

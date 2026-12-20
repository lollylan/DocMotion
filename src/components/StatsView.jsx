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
    if (pts === 0) return '#1e2433'
    const intensity = Math.min(pts / Math.max(heatmapMax, 30), 1)
    if (intensity < 0.33) return '#166534'
    if (intensity < 0.66) return '#16a34a'
    return '#4ade80'
  }

  return (
    <div className="flex flex-col pb-24 md:pb-12 min-h-screen px-5">
      {/* Header */}
      <div className="pt-12 md:pt-10 pb-6">
        <h1 className="font-display text-2xl lg:text-3xl text-white">Statistiken</h1>
        <p className="text-white/50 text-xs lg:text-sm mt-0.5">Dein Fortschritt auf einen Blick</p>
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
        <div className="bg-bg-card rounded-2xl p-4 mb-6 flex items-center gap-3">
          <ExerciseArt id={favoriteExercise.id} rounded="rounded-xl" className="w-14 h-14" />
          <div>
            <p className="text-white/40 text-xs uppercase tracking-wide">Lieblingsübung</p>
            <p className="text-white font-semibold">{favoriteExercise.name}</p>
            <p className="text-accent-green text-xs">{favoriteExercise.count}× abgeschlossen</p>
          </div>
        </div>
      )}

      <div className="lg:grid lg:grid-cols-2 lg:gap-6 lg:items-stretch">
      {/* Wochendiagramm */}
      <div className="bg-bg-card rounded-2xl p-4 lg:p-6 mb-6 flex flex-col">
        <h2 className="text-white/70 text-sm font-semibold mb-4">Letzte 7 Tage</h2>
        <div className="flex gap-2 lg:gap-4 h-28 lg:h-auto lg:flex-1 lg:min-h-[14rem]">
          {weekData.map((day) => {
            const heightPct = maxWeekPoints > 0 ? (day.points / maxWeekPoints) * 100 : 0
            return (
              <div key={day.date} className="flex-1 flex flex-col items-center gap-1.5 min-w-0">
                <span className="text-white/60 text-[10px] lg:text-xs tabular-nums h-3 lg:h-4">
                  {day.points > 0 ? day.points : ''}
                </span>
                <div className="w-full flex-1 flex items-end">
                  <div
                    className={`w-full rounded-t-lg transition-[height] duration-700 ${
                      day.isToday && day.points > 0
                        ? 'bg-gradient-to-t from-accent-green to-accent-lime'
                        : 'bg-bg-card-2'
                    }`}
                    style={{ height: day.points > 0 ? `${Math.max(heightPct, 8)}%` : '4px' }}
                  />
                </div>
                <span className={`text-[10px] lg:text-xs ${day.isToday ? 'text-accent-green font-bold' : 'text-white/50'}`}>
                  {day.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Kalender-Heatmap */}
      <div className="bg-bg-card rounded-2xl p-4 lg:p-6 mb-6">
        <h2 className="text-white/70 text-sm font-semibold mb-4 capitalize">{monthName}</h2>
        {/* Wochentag-Labels */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((d) => (
            <div key={d} className="text-center text-[9px] lg:text-xs text-white/50">{d}</div>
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
          <span className="text-[10px] lg:text-xs text-white/50">Weniger</span>
          {['#1e2433', '#166534', '#16a34a', '#4ade80'].map((c) => (
            <div key={c} className="w-3 h-3 rounded-sm" style={{ backgroundColor: c }} />
          ))}
          <span className="text-[10px] lg:text-xs text-white/50">Mehr</span>
        </div>
      </div>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <div className="bg-bg-card rounded-2xl p-4 lg:p-5">
      <Icon className={`w-6 h-6 mb-3 ${accent ? 'text-accent-green' : 'text-white/60'}`} strokeWidth={1.75} aria-hidden="true" />
      <p className="text-white/50 text-xs uppercase tracking-wide mb-1">{label}</p>
      <p className={`font-display text-2xl font-bold ${accent ? 'text-accent-green' : 'text-white'}`}>
        {value}
      </p>
    </div>
  )
}

import { Zap, Medal, Timer } from 'lucide-react'
import ProgressRing from './ProgressRing'
import StreakBadge from './StreakBadge'
import CategoryFilter from './CategoryFilter'
import ChallengeCard from './ChallengeCard'
import TodayHistory from './TodayHistory'
import { useStats } from '../hooks/useStats'
import { formatDuration } from '../utils/dateHelpers'

export default function Dashboard() {
  const {
    todayPoints,
    todayMoves,
    todaySeconds,
    todayHistory,
    dailyGoal,
    dailyProgress,
    goalReached,
    currentStreak,
  } = useStats()

  const todayLabel = new Date().toLocaleDateString('de-DE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return (
    <div className="flex flex-col pb-24 md:pb-12 min-h-screen">
      {/* Header: auf dem Handy die Marke, mit Seitenleiste der Tag */}
      <header className="px-5 pt-12 md:pt-10 pb-4 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl lg:text-3xl text-white leading-tight">
            <span className="md:hidden">DocMotion</span>
            <span className="hidden md:inline">Heute</span>
          </h1>
          <p className="text-white/50 text-xs lg:text-sm mt-0.5">
            <span className="md:hidden">Dein täglicher Fitness-Push</span>
            <span className="hidden md:inline">{todayLabel}</span>
          </p>
        </div>
        <StreakBadge streak={currentStreak} />
      </header>

      {/* Handy/Tablet: eine Spalte. Desktop: Challenge links, Fortschritt + Verlauf rechts. */}
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(340px,400px)] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:gap-y-6 lg:items-start lg:px-5 lg:pt-2">
        {/* Fortschrittsring + Tages-Stats */}
        <section
          aria-label="Tagesfortschritt"
          className="flex items-center justify-between px-5 py-4 lg:col-start-2 lg:row-start-1 lg:bg-bg-card lg:rounded-2xl lg:p-6"
        >
          <ProgressRing
            progress={dailyProgress}
            points={todayPoints}
            goal={dailyGoal}
            goalReached={goalReached}
          />
          <div className="flex flex-col gap-4 flex-1 pl-6">
            <StatItem
              icon={Zap}
              label="Punkte"
              value={`${todayPoints} / ${dailyGoal}`}
              highlight={goalReached}
            />
            <StatItem icon={Medal} label="Moves" value={todayMoves} />
            <StatItem icon={Timer} label="Zeit" value={formatDuration(todaySeconds)} />
          </div>
        </section>

        {/* Kategorie-Filter + Challenge-Karte */}
        <section className="px-5 mb-6 lg:px-0 lg:mb-0 lg:col-start-1 lg:row-start-1 lg:row-span-2">
          <div className="mb-4 lg:mb-5">
            <CategoryFilter />
          </div>
          <h2 className="text-white/50 text-xs uppercase tracking-wider mb-3 font-medium">
            Aktuelle Challenge
          </h2>
          <ChallengeCard />
        </section>

        {/* Heutiger Verlauf */}
        <section className="px-5 lg:px-0 lg:col-start-2 lg:row-start-2">
          <h2 className="text-white/50 text-xs uppercase tracking-wider mb-3 font-medium">
            Heute — {todayMoves} {todayMoves === 1 ? 'Move' : 'Moves'}
          </h2>
          <TodayHistory history={todayHistory} />
        </section>
      </div>
    </div>
  )
}

function StatItem({ icon: Icon, label, value, highlight }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-bg-card-2 flex items-center justify-center flex-shrink-0 text-white/70">
        <Icon className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
      </div>
      <div>
        <p className="text-white/50 text-[10px] uppercase tracking-wide leading-none mb-1">
          {label}
        </p>
        <p className={`font-bold text-base tabular-nums leading-none ${highlight ? 'text-accent-green' : 'text-white'}`}>
          {value}
        </p>
      </div>
    </div>
  )
}

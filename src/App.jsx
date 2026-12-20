import { useEffect } from 'react'
import useStore from './store/useStore'
import Dashboard from './components/Dashboard'
import StatsView from './components/StatsView'
import SettingsView from './components/SettingsView'
import Timer from './components/Timer'
import CompletionOverlay from './components/CompletionOverlay'
import Navigation from './components/Navigation'

export default function App() {
  const { view, phase, initExercise, checkStreak } = useStore()

  useEffect(() => {
    // Beim Start: Streak prüfen und erste Übung laden
    checkStreak()
    initExercise()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    // Handy: eine Spalte mit Navigation unten. Ab md: Seitenleiste links, Inhalt daneben.
    <div className="bg-[#0f1117] min-h-screen md:pl-56 lg:pl-60">
      <Navigation />

      <main className="mx-auto w-full max-w-[480px] md:max-w-[640px] lg:max-w-[1160px] md:px-4 lg:px-8 overflow-x-hidden">
        {view === 'dashboard' && <Dashboard />}
        {view === 'stats' && <StatsView />}
        {view === 'settings' && <SettingsView />}
      </main>

      {/* Overlays (Timer & Completion überlagern alles) */}
      {phase === 'timer' && <Timer />}
      {phase === 'completion' && <CompletionOverlay />}
    </div>
  )
}

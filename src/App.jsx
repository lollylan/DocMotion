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
  const theme = useStore((s) => s.settings.theme) || 'system'

  // Darstellung anwenden: 'system' folgt dem Gerät, sonst feste Wahl
  useEffect(() => {
    const root = document.documentElement
    if (theme === 'system') delete root.dataset.theme
    else root.dataset.theme = theme

    const syncThemeColor = () => {
      const rgb = getComputedStyle(root).getPropertyValue('--canvas').trim().split(/\s+/).join(', ')
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', `rgb(${rgb})`)
    }
    syncThemeColor()
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', syncThemeColor)
    return () => mq.removeEventListener('change', syncThemeColor)
  }, [theme])

  useEffect(() => {
    // Beim Start: Streak prüfen und erste Übung laden
    checkStreak()
    initExercise()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    // Handy: eine Spalte mit Navigation unten. Ab md: Seitenleiste links, Inhalt daneben.
    <div className="bg-canvas min-h-screen md:pl-56 lg:pl-60">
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

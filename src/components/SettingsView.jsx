import ExerciseArt from './ExerciseArt'
import { Dumbbell, StretchHorizontal, HeartPulse, Target, ListChecks, Plus, Database, TriangleAlert, Download, Upload, X, SunMoon, Sun, Moon, Monitor } from 'lucide-react'
import { useState, useRef } from 'react'
import useStore from '../store/useStore'
import { exercises, getAllExercises } from '../data/exercises'
import { importDataFromFile } from '../utils/storage'

const CATEGORY_LABELS = { kraft: 'Kraft', dehnen: 'Dehnen', cardio: 'Cardio' }
const CATEGORY_ICONS = { kraft: Dumbbell, dehnen: StretchHorizontal, cardio: HeartPulse }
const CATEGORY_LIST = ['kraft', 'dehnen', 'cardio']
const THEMES = [
  { id: 'system', label: 'System', Icon: Monitor },
  { id: 'light', label: 'Hell', Icon: Sun },
  { id: 'dark', label: 'Dunkel', Icon: Moon },
]

export default function SettingsView() {
  const { settings, stats, updateSettings, toggleExercise, addCustomExercise, removeCustomExercise, exportData, importData, resetData } = useStore()

  const [newExercise, setNewExercise] = useState({
    name: '', description: '', category: 'kraft', duration: 30, points: 5, difficulty: 1,
  })
  const [showAddForm, setShowAddForm] = useState(false)
  const [importError, setImportError] = useState('')
  const [showResetConfirm, setShowResetConfirm] = useState(false)
  const fileInputRef = useRef()

  const allExercises = getAllExercises(settings.customExercises)

  const handleAddExercise = () => {
    if (!newExercise.name.trim()) return
    const id = `custom-${Date.now()}`
    addCustomExercise({
      ...newExercise,
      id,
      instructions: [],
      duration: Number(newExercise.duration),
      points: Number(newExercise.points),
      difficulty: Number(newExercise.difficulty),
    })
    setNewExercise({ name: '', description: '', category: 'kraft', duration: 30, points: 5, difficulty: 1 })
    setShowAddForm(false)
  }

  const handleImport = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImportError('')
    try {
      const data = await importDataFromFile(file)
      importData(data)
    } catch (err) {
      setImportError(err.message)
    }
    e.target.value = ''
  }

  const handleReset = () => {
    resetData()
    setShowResetConfirm(false)
  }

  return (
    <div className="flex flex-col pb-24 md:pb-12 min-h-screen px-5">
      {/* Header */}
      <div className="pt-12 md:pt-10 pb-6">
        <h1 className="font-display text-2xl lg:text-3xl text-ink">Einstellungen</h1>
        <p className="text-ink/60 text-xs lg:text-sm mt-0.5">Passe die App an deine Bedürfnisse an</p>
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(320px,380px)] lg:grid-rows-[auto_1fr] lg:gap-x-6 lg:items-start">
      <div className="contents lg:block lg:col-start-2 lg:row-start-1">
      {/* Tagesziel */}
      <Section icon={Target} title="Tagesziel" className="order-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-ink/70 text-sm">Punkte pro Tag</span>
          <span className="text-accent-text font-bold tabular-nums">{settings.dailyGoal}</span>
        </div>
        <input
          type="range"
          min={10}
          max={100}
          step={5}
          value={settings.dailyGoal}
          onChange={(e) => updateSettings({ dailyGoal: Number(e.target.value) })}
          className="w-full"
          aria-label="Tagesziel in Punkten"
        />
        <div className="flex justify-between mt-1">
          <span className="text-ink/60 text-xs">10</span>
          <span className="text-ink/60 text-xs">100</span>
        </div>
      </Section>

      {/* Darstellung */}
      <Section icon={SunMoon} title="Darstellung" className="order-1">
        <div role="radiogroup" aria-label="Darstellung" className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-surface-2">
          {THEMES.map(({ id, label, Icon }) => {
            const active = (settings.theme || 'system') === id
            return (
              <button
                key={id}
                role="radio"
                aria-checked={active}
                onClick={() => updateSettings({ theme: id })}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium btn-tap ${
                  active ? 'bg-surface text-ink' : 'text-ink/60 hover:text-ink'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                {label}
              </button>
            )
          })}
        </div>
      </Section>
      </div>

      <div className="contents lg:block lg:col-start-1 lg:row-start-1 lg:row-span-2">
      {/* Übungen aktivieren/deaktivieren */}
      <Section icon={ListChecks} title="Übungen" className="order-2">
        <p className="text-ink/60 text-xs mb-3">Deaktivierte Übungen erscheinen nicht mehr als Challenge.</p>
        {CATEGORY_LIST.map((cat) => (
          <div key={cat} className="mb-4">
            <CategoryHeading cat={cat} />
            <div className="flex flex-col lg:grid lg:grid-cols-2 gap-2">
              {allExercises.filter((e) => e.category === cat).map((ex) => {
                const disabled = settings.disabledExercises.includes(ex.id)
                const isCustom = !!ex.id.startsWith('custom-')
                return (
                  <div key={ex.id} className="flex items-center justify-between bg-surface-2 rounded-xl px-3 py-2.5">
                    <div className="flex items-center gap-2.5 flex-1 min-w-0">
                      <ExerciseArt id={ex.id} rounded="rounded-lg" className="w-9 h-9" />
                      <span className={`text-sm truncate ${disabled ? 'text-ink/60 line-through' : 'text-ink/80'}`}>
                        {ex.name}
                      </span>
                      {isCustom && <span className="text-[11px] text-kraft bg-kraft/10 px-1.5 rounded">Eigene</span>}
                    </div>
                    <div className="flex items-center gap-2 ml-2">
                      {isCustom && (
                        <button
                          onClick={() => removeCustomExercise(ex.id)}
                          className="text-danger/80 hover:text-danger text-xs px-1.5 py-0.5 rounded"
                          aria-label={`${ex.name} löschen`}
                        >
                          <X className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                      <Toggle
                        checked={!disabled}
                        onChange={() => toggleExercise(ex.id)}
                        label={ex.name}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </Section>

      {/* Eigene Übung hinzufügen */}
      <Section icon={Plus} title="Eigene Übung" className="order-3">
        {!showAddForm ? (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full py-3 rounded-xl border border-dashed border-ink/20 text-ink/60 hover:text-ink hover:border-ink/40 transition-all text-sm btn-tap"
          >
            + Neue Übung hinzufügen
          </button>
        ) : (
          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Name der Übung *"
              value={newExercise.name}
              onChange={(e) => setNewExercise((p) => ({ ...p, name: e.target.value }))}
              className="bg-surface-2 rounded-xl px-4 py-3 text-ink text-sm placeholder-ink/50 outline-none border border-ink/10 focus:border-accent transition-colors"
            />
            <textarea
              placeholder="Kurze Beschreibung"
              value={newExercise.description}
              onChange={(e) => setNewExercise((p) => ({ ...p, description: e.target.value }))}
              rows={2}
              className="bg-surface-2 rounded-xl px-4 py-3 text-ink text-sm placeholder-ink/50 outline-none border border-ink/10 focus:border-accent transition-colors resize-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-ink/60 text-xs mb-1 block">Kategorie</label>
                <select
                  value={newExercise.category}
                  onChange={(e) => setNewExercise((p) => ({ ...p, category: e.target.value }))}
                  className="w-full bg-surface-2 rounded-xl px-3 py-2.5 text-ink text-sm border border-ink/10 focus:border-accent outline-none"
                >
                  {CATEGORY_LIST.map((c) => (
                    <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-ink/60 text-xs mb-1 block">Schwierigkeit</label>
                <select
                  value={newExercise.difficulty}
                  onChange={(e) => setNewExercise((p) => ({ ...p, difficulty: e.target.value }))}
                  className="w-full bg-surface-2 rounded-xl px-3 py-2.5 text-ink text-sm border border-ink/10 focus:border-accent outline-none"
                >
                  <option value={1}>1 – Leicht</option>
                  <option value={2}>2 – Mittel</option>
                  <option value={3}>3 – Schwer</option>
                </select>
              </div>
              <div>
                <label className="text-ink/60 text-xs mb-1 block">Dauer (Sek.)</label>
                <input
                  type="number"
                  min={15}
                  max={120}
                  value={newExercise.duration}
                  onChange={(e) => setNewExercise((p) => ({ ...p, duration: e.target.value }))}
                  className="w-full bg-surface-2 rounded-xl px-3 py-2.5 text-ink text-sm border border-ink/10 focus:border-accent outline-none"
                />
              </div>
              <div>
                <label className="text-ink/60 text-xs mb-1 block">Punkte (3–10)</label>
                <input
                  type="number"
                  min={1}
                  max={15}
                  value={newExercise.points}
                  onChange={(e) => setNewExercise((p) => ({ ...p, points: e.target.value }))}
                  className="w-full bg-surface-2 rounded-xl px-3 py-2.5 text-ink text-sm border border-ink/10 focus:border-accent outline-none"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleAddExercise}
                disabled={!newExercise.name.trim()}
                className="flex-1 py-3 rounded-xl bg-accent text-accent-ink font-bold text-sm btn-tap disabled:opacity-40"
              >
                Speichern
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 py-3 rounded-xl bg-surface-2 text-ink/60 text-sm btn-tap"
              >
                Abbrechen
              </button>
            </div>
          </div>
        )}
      </Section>

      </div>

      <div className="contents lg:block lg:col-start-2 lg:row-start-2">
      {/* Daten */}
      <Section icon={Database} title="Daten" className="order-4">
        <div className="flex flex-col gap-2">
          <button
            onClick={exportData}
            className="w-full py-3 rounded-xl bg-kraft/10 text-kraft font-medium text-sm btn-tap hover:bg-kraft/20 transition-colors"
          >
            <span className="inline-flex items-center gap-2"><Download className="w-4 h-4" aria-hidden="true" />Daten exportieren (JSON)</span>
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-3 rounded-xl bg-ink/5 text-ink/70 font-medium text-sm btn-tap hover:bg-ink/10 transition-colors"
          >
            <span className="inline-flex items-center gap-2"><Upload className="w-4 h-4" aria-hidden="true" />Daten importieren (JSON)</span>
          </button>
          <input ref={fileInputRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
          {importError && <p className="text-danger text-xs text-center">{importError}</p>}
        </div>
      </Section>

      {/* Gefährliche Zone */}
      <Section icon={TriangleAlert} title="Zurücksetzen" className="order-5">
        <p className="text-ink/60 text-xs mb-3">
          Alle Fortschritte, Statistiken und den Streak unwiderruflich löschen.
        </p>
        {!showResetConfirm ? (
          <button
            onClick={() => setShowResetConfirm(true)}
            className="w-full py-3 rounded-xl bg-danger/10 text-danger font-medium text-sm btn-tap hover:bg-danger/20 transition-colors"
          >
            Daten zurücksetzen
          </button>
        ) : (
          <div className="flex flex-col gap-2">
            <p className="text-danger text-sm text-center font-medium">Wirklich alle Daten löschen?</p>
            <div className="flex gap-2">
              <button onClick={handleReset} className="flex-1 py-3 rounded-xl bg-danger-fill text-[#fff] font-bold text-sm btn-tap">
                Ja, löschen
              </button>
              <button onClick={() => setShowResetConfirm(false)} className="flex-1 py-3 rounded-xl bg-surface-2 text-ink/60 text-sm btn-tap">
                Abbrechen
              </button>
            </div>
          </div>
        )}
      </Section>

      </div>
      </div>

      {/* App-Info */}
      <div className="text-center py-6 text-ink/60 text-xs">
        <p>DocMotion v1.0</p>
        <p className="mt-1">Bewegt durch den Alltag</p>
      </div>
    </div>
  )
}

function CategoryHeading({ cat }) {
  const Icon = CATEGORY_ICONS[cat]
  return (
    <p className="flex items-center gap-2 text-ink/70 text-xs font-semibold mb-2">
      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
      {CATEGORY_LABELS[cat]}
    </p>
  )
}

function Section({ icon: Icon, title, children, className = '' }) {
  return (
    <div className={`bg-surface rounded-2xl p-4 lg:p-5 mb-4 ${className}`}>
      <h2 className="flex items-center gap-2 text-ink font-semibold text-sm mb-3">
        {Icon && <Icon className="w-4 h-4 text-ink/60" aria-hidden="true" />}
        {title}
      </h2>
      {children}
    </div>
  )
}

function Toggle({ checked, onChange, label }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative w-10 h-6 rounded-full transition-colors btn-tap flex-shrink-0 ${
        checked ? 'bg-accent' : 'bg-ink/15'
      }`}
    >
      <span
        className={`absolute left-0 top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-1'
        }`}
      />
    </button>
  )
}

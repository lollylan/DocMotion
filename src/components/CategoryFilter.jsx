import { LayoutGrid, Dumbbell, StretchHorizontal, HeartPulse } from 'lucide-react'
import useStore from '../store/useStore'

const CATEGORIES = [
  { id: 'alle', label: 'Alle', Icon: LayoutGrid },
  { id: 'kraft', label: 'Kraft', Icon: Dumbbell },
  { id: 'dehnen', label: 'Dehnen', Icon: StretchHorizontal },
  { id: 'cardio', label: 'Cardio', Icon: HeartPulse },
]

export default function CategoryFilter() {
  const { selectedCategory, setCategory } = useStore()

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide" role="tablist" aria-label="Kategorie-Filter">
      {CATEGORIES.map((cat) => {
        const active = selectedCategory === cat.id
        return (
          <button
            key={cat.id}
            role="tab"
            aria-selected={active}
            onClick={() => setCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all btn-tap flex-shrink-0 ${
              active
                ? 'bg-accent text-accent-ink font-semibold'
                : 'bg-surface-2 text-ink/60 hover:text-ink hover:bg-ink/10'
            }`}
          >
            <cat.Icon className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>{cat.label}</span>
          </button>
        )
      })}
    </div>
  )
}

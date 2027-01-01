import React from 'react'
import { ArrowLeft, ArrowRight, HelpCircle, Check } from 'lucide-react'
import { CONCEPTS } from '../data/concepts.js'

export default function Concepts({ ratings, onChange, onBack, onFinish }) {
  const setEntry = (id, patch) => onChange({ ...ratings, [id]: { ...ratings[id], ...patch } })
  const filled = CONCEPTS.filter((c) => ratings[c.id]?.unknown || typeof ratings[c.id]?.rating === 'number').length

  return (
    <div className="space-y-6 animate-fadeUp">
      <div className="card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="label-kicker">Шаг 3 из 3</div>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Отношение к базовым концептам
            </h1>
          </div>
          <span className="chip">Оценено {filled} из {CONCEPTS.length}</span>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          Перед каждым понятием — простое определение без оценок. Поставьте оценку от 1 до 10 или
          отметьте «Незнакомый термин», если впервые его встречаете. Позже мы сравним эти оценки с
          вашими ответами на вопросы.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-poleA" /> 1 — резко отрицательно
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-poleB" /> 10 — полностью поддерживаю
          </span>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {CONCEPTS.map((concept) => {
          const entry = ratings[concept.id] || {}
          const unknown = Boolean(entry.unknown)
          const value = entry.rating ?? 5
          return (
            <div
              key={concept.id}
              className={`card p-5 transition ${unknown ? 'opacity-80' : ''}`}
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-base font-semibold text-ink">{concept.term}</h2>
                {!unknown && (
                  <span className="rounded-lg bg-canvas px-2.5 py-1 text-sm font-semibold tabular-nums text-ink">
                    {value} / 10
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{concept.definition}</p>

              <div className={`mt-4 ${unknown ? 'pointer-events-none opacity-40' : ''}`}>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={value}
                  onChange={(e) => setEntry(concept.id, { rating: Number(e.target.value), unknown: false })}
                  className="self-slider"
                  style={{
                    background: 'linear-gradient(90deg, #0D9488 0%, #CBD5E1 50%, #D97706 100%)',
                  }}
                  aria-label={`Оценка термина ${concept.term}`}
                />
                <div className="mt-1.5 flex justify-between px-0.5 text-[10px] tabular-nums text-muted/60">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <span key={n} className={!unknown && n === value ? 'font-bold text-ink' : ''}>
                      {n}
                    </span>
                  ))}
                </div>
              </div>

              <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-xs text-muted hover:text-ink">
                <input
                  type="checkbox"
                  checked={unknown}
                  onChange={(e) => setEntry(concept.id, { unknown: e.target.checked })}
                  className="h-4 w-4 rounded border-line text-ink accent-ink"
                />
                <HelpCircle className="h-3.5 w-3.5" />
                Незнакомый термин
              </label>
            </div>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="btn-secondary">
          <ArrowLeft className="h-4 w-4" /> К вопросам
        </button>
        <button type="button" onClick={onFinish} className="btn-primary px-6">
          <Check className="h-4 w-4" /> Построить портрет <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

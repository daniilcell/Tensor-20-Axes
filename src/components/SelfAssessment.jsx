import React from 'react'
import { ArrowRight, ArrowLeft, RotateCcw } from 'lucide-react'
import { SELF_SPHERES } from '../data/axes.js'

export default function SelfAssessment({ ratings, onChange, onBack, onNext }) {
  const setRating = (id, value) => onChange({ ...ratings, [id]: value })

  return (
    <div className="space-y-6 animate-fadeUp">
      <div className="card p-6 sm:p-8">
        <div className="label-kicker">Шаг 1 из 3</div>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Кто я, по моему мнению?
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Оцените свои взгляды до начала теста. Здесь нет верных ответов: потом мы сравним эту
          самооценку с тем, что покажут ваши ответы на вопросы.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-poleA" /> 1 — левый край шкалы
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-poleB" /> 10 — правый край шкалы
          </span>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {SELF_SPHERES.map((sphere) => {
          const value = ratings[sphere.id] ?? 5
          return (
            <div key={sphere.id} className="card p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-base font-semibold text-ink">{sphere.title}</h2>
                <span className="rounded-lg bg-canvas px-2.5 py-1 text-sm font-semibold tabular-nums text-ink">
                  {value} / 10
                </span>
              </div>

              <div className="mt-5">
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={value}
                  onChange={(e) => setRating(sphere.id, Number(e.target.value))}
                  className="self-slider"
                  style={{
                    background: 'linear-gradient(90deg, #0D9488 0%, #CBD5E1 50%, #D97706 100%)',
                  }}
                  aria-label={sphere.title}
                />
                <div className="mt-2 flex justify-between px-0.5 text-[10px] tabular-nums text-muted/60">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <span key={n} className={n === value ? 'font-bold text-ink' : ''}>
                      {n}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs leading-snug">
                <div className="rounded-xl bg-poleA-pale p-2.5 text-poleA-deep">
                  <span className="font-semibold">1 · </span>
                  {sphere.low}
                </div>
                <div className="rounded-xl bg-poleB-pale p-2.5 text-right text-poleB-deep">
                  <span className="font-semibold">10 · </span>
                  {sphere.high}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="btn-quiet">
          <ArrowLeft className="h-4 w-4" /> На главную
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onChange(Object.fromEntries(SELF_SPHERES.map((s) => [s.id, 5])))
            }
            className="btn-secondary text-muted"
          >
            <RotateCcw className="h-4 w-4" /> По 5/10
          </button>
          <button type="button" onClick={onNext} className="btn-primary">
            Перейти к тесту <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

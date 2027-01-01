import React, { useMemo } from 'react'
import { SlidersHorizontal, RotateCcw, ArrowRight, Share2, Sparkles } from 'lucide-react'
import { AXES, BLOCKS } from '../data/axes.js'
import { analyzeProfile, encodeProfile } from '../engine/score.js'

export default function Sandbox({ axes, onChange, onApply, onOpenCode }) {
  const result = useMemo(() => analyzeProfile(axes), [axes])
  const setAxis = (axisId, value) => {
    const next = [...axes]
    next[axisId - 1] = Number(value)
    onChange(next)
  }

  return (
    <div className="space-y-6 animate-fadeUp">
      <div className="card p-6 sm:p-8">
        <div className="label-kicker">Режим песочницы (20 осей)</div>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Настройте шкалы вручную
          </h1>
          <span className="chip">
            <SlidersHorizontal className="h-3.5 w-3.5 text-poleA" /> расчёт обновляется сразу
          </span>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          Двигайте ползунки от <strong className="font-medium text-poleA-deep">0% (полюс А)</strong> к{' '}
          <strong className="font-medium text-poleB-deep">100% (полюс Б)</strong> — портрет,
          ближайшая идеология и название пересчитываются в реальном времени. Это удобно, чтобы
          проверить устойчивость результата или сравнить гипотетические позиции.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-4">
          {BLOCKS.map((block) => (
            <section key={block.id} className="card p-5 sm:p-6">
              <div className="mb-5 flex items-baseline justify-between gap-2 border-b border-line pb-3">
                <div>
                  <div className="label-kicker">Блок {block.id}</div>
                  <h2 className="mt-0.5 text-base font-semibold text-ink">{block.title}</h2>
                </div>
                <span className="hidden text-xs text-muted sm:block">{block.subtitle}</span>
              </div>

              <div className="space-y-5">
                {AXES.filter((axis) => axis.block === block.id).map((axis) => {
                  const value = Math.round(axes[axis.id - 1])
                  return (
                    <div key={axis.id}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label htmlFor={`axis-${axis.id}`} className="text-sm font-medium text-ink">
                          <span className="mr-1.5 text-muted/70">{axis.id}.</span>
                          {axis.name}
                        </label>
                        <span className="rounded-md bg-canvas px-2 py-0.5 text-xs font-semibold tabular-nums text-ink">
                          {value}%
                        </span>
                      </div>
                      <div className="mt-2">
                        <input
                          id={`axis-${axis.id}`}
                          type="range"
                          min="0"
                          max="100"
                          step="1"
                          value={value}
                          onChange={(e) => setAxis(axis.id, e.target.value)}
                          className="axis-slider"
                          style={{
                            background: `linear-gradient(90deg, #0D9488 0%, #0D9488 ${100 - value}%, #D97706 ${100 - value}%, #D97706 100%)`,
                          }}
                        />
                      </div>
                      <div className="mt-1.5 flex items-start justify-between gap-3 text-[11px] leading-snug">
                        <span className="max-w-[48%] text-poleA-deep/90">
                          <span className="font-semibold tabular-nums">{100 - value}%</span> · {axis.poleA.label}
                        </span>
                        <span className="max-w-[48%] text-right text-poleB-deep/90">
                          <span className="font-semibold tabular-nums">{value}%</span> · {axis.poleB.label}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Живая сводка */}
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="card p-5">
            <div className="chip mb-3">
              <Sparkles className="h-3.5 w-3.5 text-poleA" /> живой расчёт
            </div>
            <div className="label-kicker">Сгенерированный портрет</div>
            <h2 className="mt-1.5 text-lg font-semibold leading-snug text-ink">{result.title}</h2>

            <div className="mt-4 space-y-2 rounded-xl bg-canvas p-3.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted">Ближайшая ветвь</span>
                <span className="font-semibold text-poleA-deep">
                  {result.primary.ideology.title} · {result.primary.match}%
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted">Альтернатива</span>
                <span className="font-semibold text-ink">
                  {result.alternative.ideology.title} · {result.alternative.match}%
                </span>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-muted">
              {result.primary.ideology.description}
            </p>

            <div className="mt-5 space-y-2">
              <button type="button" onClick={onApply} className="btn-primary w-full">
                Открыть полный портрет <ArrowRight className="h-4 w-4" />
              </button>
              <button type="button" onClick={onOpenCode} className="btn-secondary w-full">
                <Share2 className="h-4 w-4" /> Поделиться кодом профиля
              </button>
              <button
                type="button"
                onClick={() => onChange(Array(20).fill(50))}
                className="btn-quiet w-full"
              >
                <RotateCcw className="h-4 w-4" /> Сбросить все к 50%
              </button>
            </div>

            <div className="mt-5 border-t border-line pt-3 text-[11px] leading-relaxed text-muted">
              Код текущего профиля: <span className="font-mono text-ink">{encodeProfile(axes)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

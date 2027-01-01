import React, { useMemo, useState } from 'react'
import {
  Share2,
  Copy,
  SlidersHorizontal,
  Check,
  Sparkles,
  GitCompareArrows,
  Layers,
  Wallet,
  Users,
  Landmark,
  Cpu,
  AlertTriangle,
  RotateCcw,
  Info,
} from 'lucide-react'
import { AxisBlocks } from './AxisBar.jsx'
import {
  analyzeProfile,
  computeExpectationGaps,
  computeConceptMatches,
  encodeProfile,
} from '../engine/score.js'

const BULLET_ICONS = {
  economy: Wallet,
  society: Users,
  power: Landmark,
  tech: Cpu,
}

export default function Results({
  axes,
  selfRatings,
  conceptRatings,
  onSandbox,
  onRestart,
  isGuest = false,
}) {
  const [copied, setCopied] = useState(null)
  const result = useMemo(() => analyzeProfile(axes), [axes])
  const gaps = useMemo(() => computeExpectationGaps(axes, selfRatings), [axes, selfRatings])
  const concepts = useMemo(() => computeConceptMatches(axes, conceptRatings), [axes, conceptRatings])
  const dissonances = concepts.filter((c) => c.dissonance)
  const highlightedGaps = gaps.filter((g) => g.highlight)
  const code = encodeProfile(axes)

  const copyText = async (text, kind) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const area = document.createElement('textarea')
      area.value = text
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      area.remove()
    }
    setCopied(kind)
    window.setTimeout(() => setCopied(null), 2400)
  }

  const shareUrl = `${window.location.origin}${window.location.pathname}#profile=${code}`

  return (
    <div className="space-y-8 animate-fadeUp">
      {/* Карточка главного результата */}
      <section className="card overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-poleA via-[#9CA3AF] to-poleB" />
        <div className="p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="chip">
              <Sparkles className="h-3.5 w-3.5 text-poleA" />
              {isGuest ? 'Загруженный профиль' : 'Ваш портрет по 20 осям'}
            </div>
            <span className="text-xs tabular-nums text-muted">Код: {code.slice(0, 8)}…{code.slice(-4)}</span>
          </div>

          <h1 className="mt-5 max-w-4xl text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
            {result.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="rounded-xl bg-poleA-pale px-4 py-2.5">
              <div className="text-[11px] font-medium uppercase tracking-wide text-poleA-deep/80">
                Ближайшая ветвь
              </div>
              <div className="text-sm font-semibold text-poleA-deep">
                {result.primary.ideology.title} · {result.primary.match}%
              </div>
            </div>
            <div className="rounded-xl bg-canvas px-4 py-2.5">
              <div className="text-[11px] font-medium uppercase tracking-wide text-muted">
                Альтернатива
              </div>
              <div className="text-sm font-semibold text-ink">
                {result.alternative.ideology.title} · {result.alternative.match}%
              </div>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">
            {result.primary.ideology.description} Совпадение рассчитано как евклидово расстояние
            между вашим вектором из 20 осей и эталонными позициями — это не ярлык, а ближайшая точка
            отсылки.
          </p>

          <div className="mt-6">
            <div className="label-kicker mb-3">Перевод на обычный язык</div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {result.bullets.map((bullet) => {
                const Icon = BULLET_ICONS[bullet.key]
                return (
                  <div key={bullet.key} className="flex gap-3 rounded-xl bg-canvas p-3.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-ink shadow-sm">
                      <Icon className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-ink">{bullet.label}</div>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{bullet.text}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-line pt-5">
            <button type="button" onClick={onSandbox} className="btn-primary">
              <SlidersHorizontal className="h-4 w-4" /> Открыть в симуляторе и покрутить оси
            </button>
            <button type="button" onClick={() => copyText(shareUrl, 'link')} className="btn-secondary">
              {copied === 'link' ? <Check className="h-4 w-4 text-poleA" /> : <Share2 className="h-4 w-4" />}
              {copied === 'link' ? 'Ссылка скопирована' : 'Поделиться ссылкой'}
            </button>
            <button type="button" onClick={() => copyText(code, 'code')} className="btn-secondary">
              {copied === 'code' ? <Check className="h-4 w-4 text-poleA" /> : <Copy className="h-4 w-4" />}
              {copied === 'code' ? 'Код скопирован' : 'Скопировать код профиля'}
            </button>
          </div>
        </div>
      </section>

      {/* Блок 1: 20 шкал */}
      <section>
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="label-kicker">Блок 1</div>
            <h2 className="mt-0.5 flex items-center gap-2 text-xl font-semibold text-ink">
              <Layers className="h-5 w-5 text-poleA" /> 20 шкал по 5 блокам
            </h2>
          </div>
          <span className="text-xs text-muted">Нажмите на название оси, чтобы увидеть пояснение полюсов</span>
        </div>
        <AxisBlocks axes={axes} />
      </section>

      {/* Блок 2: Ожидание vs Реальность */}
      <section className="card p-6 sm:p-8">
        <div className="label-kicker">Блок 2</div>
        <h2 className="mt-0.5 flex items-center gap-2 text-xl font-semibold text-ink">
          <GitCompareArrows className="h-5 w-5 text-poleA" /> Ожидание vs Реальность
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">
          Слева — самооценка из первого шага (1–10), справа — то же значение, рассчитанное по
          вашим ответам на вопросы. Выделены расхождения от 2,5 балла.
        </p>

        {isGuest ? (
          <div className="mt-5 rounded-xl bg-canvas p-4 text-sm text-muted">
            Для сравнения с самооценкой пройдите тест на этом устройстве — загруженный по коду профиль
            содержит только 20 значений осей.
          </div>
        ) : (
          <>
            <div className="mt-6 space-y-3">
              {gaps.map((gap) => (
                <div
                  key={gap.sphere.id}
                  className={`rounded-xl border p-4 ${
                    gap.highlight
                      ? 'border-poleB/35 bg-poleB-pale/70'
                      : 'border-line bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-ink">{gap.sphere.title}</span>
                      {gap.highlight && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-poleB-deep">
                          <AlertTriangle className="h-3 w-3" /> расхождение {Math.abs(gap.diff)} б.
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs tabular-nums">
                      <span className="text-muted">
                        самооценка <strong className="text-ink">{gap.self}/10</strong>
                      </span>
                      <span className="text-muted/40">→</span>
                      <span className="text-muted">
                        по ответам <strong className="text-ink">{gap.real}/10</strong>
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <div>
                      <div className="mb-1 text-[10px] uppercase tracking-wide text-muted">Самооценка</div>
                      <div className="h-2 overflow-hidden rounded-full bg-line">
                        <div className="h-full rounded-full bg-ink/70" style={{ width: `${gap.self * 10}%` }} />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 text-[10px] uppercase tracking-wide text-muted">По ответам</div>
                      <div className="h-2 overflow-hidden rounded-full bg-line">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-poleA to-poleB"
                          style={{ width: `${gap.real * 10}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {gap.highlight && (
                    <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-poleB-deep">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{gap.explanation}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted">
              {highlightedGaps.length === 0
                ? 'Заметных расхождений между самооценкой и ответами нет.'
                : `Заметных расхождений: ${highlightedGaps.length} из 5 сфер.`}
            </p>
          </>
        )}
      </section>

      {/* Блок 3: Матрица концептов */}
      <section className="card p-6 sm:p-8">
        <div className="label-kicker">Блок 3</div>
        <h2 className="mt-0.5 flex items-center gap-2 text-xl font-semibold text-ink">
          <GitCompareArrows className="h-5 w-5 text-poleA" /> Матрица концептов и диссонансы
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-muted">
          Ваша оценка термина сравнивается с позицией, которая следует из ответов на связанные оси.
          Мягко подсвечены расхождения от 2,5 балла — это не ошибка, а повод посмотреть на свою
          карту внимательнее.
        </p>

        {isGuest ? (
          <div className="mt-5 rounded-xl bg-canvas p-4 text-sm text-muted">
            Оценки терминов хранятся на устройстве и не передаются в коде профиля.
          </div>
        ) : (
          <>
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {concepts.map((item) => (
                <div
                  key={item.concept.id}
                  className={`rounded-xl border p-3 text-xs ${
                    item.dissonance
                      ? 'border-poleB/40 bg-poleB-pale'
                      : item.unknown
                        ? 'border-dashed border-line bg-canvas/60 text-muted'
                        : 'border-line bg-white'
                  }`}
                >
                  <div className="font-semibold text-ink">{item.concept.term}</div>
                  <div className="mt-1.5 flex items-center justify-between tabular-nums text-muted">
                    {item.unknown ? (
                      <span>Незнакомый термин</span>
                    ) : (
                      <>
                        <span>оценка <strong className="text-ink">{item.rating}/10</strong></span>
                        <span>по осям <strong className="text-ink">{item.implied}/10</strong></span>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-ink">
                {dissonances.length > 0
                  ? `Обнаружено расхождений: ${dissonances.length}`
                  : 'Явных противоречий не найдено'}
              </h3>
              {dissonances.length > 0 ? (
                <div className="mt-3 space-y-2.5">
                  {dissonances.map((item) => (
                    <div
                      key={item.concept.id}
                      className="flex gap-3 rounded-xl border border-poleB/25 bg-poleB-pale/70 p-3.5"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-poleB-deep">
                        <AlertTriangle className="h-4 w-4" />
                      </span>
                      <p className="text-xs leading-relaxed text-ink">{item.explanation}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-xs text-muted">
                  Оценки понятий согласованы с вашими ответами на вопросы.
                </p>
              )}
            </div>
          </>
        )}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
        <button type="button" onClick={onSandbox} className="btn-secondary">
          <SlidersHorizontal className="h-4 w-4" /> Покрутить оси вручную
        </button>
        <button type="button" onClick={onRestart} className="btn-quiet">
          <RotateCcw className="h-4 w-4" /> Пройти заново
        </button>
      </div>
    </div>
  )
}

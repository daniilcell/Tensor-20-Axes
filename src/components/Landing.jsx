import React from 'react'
import {
  ArrowRight,
  SlidersHorizontal,
  Sparkles,
  ListChecks,
  Scale,
  Layers,
  ShieldCheck,
  Compass,
} from 'lucide-react'
import { BLOCKS } from '../data/axes.js'

const STEPS = [
  {
    icon: Scale,
    title: 'Самооценка',
    text: 'Пять шкал от 1 до 10: как вы сами описываете свои взгляды до теста.',
  },
  {
    icon: ListChecks,
    title: 'Тест по 20 осям',
    text: '40 или 80 нейтральных утверждений. Согласие или несогласие — без «правильных» ответов.',
  },
  {
    icon: Layers,
    title: 'Отношение к концептам',
    text: '16 понятий с простыми определениями: что вам близко, а что незнакомо.',
  },
]

export default function Landing({ testLength, setTestLength, onStart, onSandbox }) {
  return (
    <div className="space-y-8 animate-fadeUp">
      {/* Hero */}
      <section className="card relative overflow-hidden p-7 sm:p-10">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
          style={{ background: 'linear-gradient(135deg, #0D9488, #D97706)' }}
        />
        <div className="relative max-w-3xl">
          <div className="chip mb-5">
            <Compass className="h-3.5 w-3.5 text-poleA" /> 5 блоков · 20 осей · 15 эталонных ветвей
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl sm:leading-[1.12]">
            Карта взглядов по 20 осям
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Вместо одного ярлыка — подробный портрет. Система задаёт вопросы по экономике,
            обществу, власти, культуре и технологиям, сравнивает ваши ответы с 15 эталонными
            позициями и показывает, где ваша самооценка расходится с реальными ответами.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-muted">
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-poleA" /> Полюс А · 0%
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-poleB" /> Полюс Б · 100%
            </span>
            <span className="text-muted/60">
              Два спокойных цвета вместо привычной партийной палитры
            </span>
          </div>
        </div>
      </section>

      {/* 3 шага */}
      <section className="grid gap-4 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <div key={step.title} className="card p-5">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-canvas text-ink">
                <step.icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <span className="text-xs font-semibold tabular-nums text-muted/50">0{index + 1}</span>
            </div>
            <h2 className="mt-4 text-base font-semibold text-ink">{step.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.text}</p>
          </div>
        ))}
      </section>

      {/* Выбор длины + запуск */}
      <section className="card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="label-kicker">Перед стартом</div>
            <h2 className="mt-1 text-lg font-semibold text-ink">Выберите длину теста</h2>
          </div>
          <span className="text-xs text-muted">Прогресс сохраняется автоматически</span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setTestLength('express')}
            className={`rounded-2xl border p-4 text-left transition ${
              testLength === 'express'
                ? 'border-ink bg-canvas ring-1 ring-ink/10'
                : 'border-line bg-white hover:border-[#C9D3DC]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">Экспресс</span>
              <span className="chip">≈ 5 минут</span>
            </div>
            <p className="mt-1.5 text-sm text-muted">40 вопросов — по 2 на каждую ось.</p>
          </button>

          <button
            type="button"
            onClick={() => setTestLength('full')}
            className={`rounded-2xl border p-4 text-left transition ${
              testLength === 'full'
                ? 'border-ink bg-canvas ring-1 ring-ink/10'
                : 'border-line bg-white hover:border-[#C9D3DC]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">Полный</span>
              <span className="chip">≈ 10 минут</span>
            </div>
            <p className="mt-1.5 text-sm text-muted">80 вопросов — по 4 на каждую ось, точнее карта.</p>
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" onClick={onStart} className="btn-primary px-6">
            <Sparkles className="h-4 w-4" /> Начать анализ <ArrowRight className="h-4 w-4" />
          </button>
          <button type="button" onClick={onSandbox} className="btn-secondary">
            <SlidersHorizontal className="h-4 w-4" /> Открыть симулятор 20 осей
          </button>
        </div>
      </section>

      {/* Обзор блоков */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-ink">Структура карты</h2>
          <span className="text-xs text-muted">Каждый блок по 4 оси</span>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {BLOCKS.map((block) => (
            <div key={block.id} className="card p-3.5">
              <div className="label-kicker">Блок {block.id}</div>
              <div className="mt-1 text-sm font-medium text-ink">{block.title}</div>
              <div className="mt-1 text-xs leading-snug text-muted">{block.subtitle}</div>
            </div>
          ))}
        </div>
      </section>

      <p className="flex items-center gap-2 text-xs text-muted">
        <ShieldCheck className="h-4 w-4 shrink-0 text-poleA" />
        Всё считается в браузере: нет регистрации, серверов и передачи ответов третьим лицам.
      </p>
    </div>
  )
}

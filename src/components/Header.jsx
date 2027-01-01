import React from 'react'
import { Compass, SlidersHorizontal, KeyRound, ArrowLeft } from 'lucide-react'

export const STEPS = [
  { id: 'landing', label: 'Старт' },
  { id: 'self', label: 'Самооценка' },
  { id: 'quiz', label: '20 осей' },
  { id: 'concepts', label: 'Концепты' },
  { id: 'results', label: 'Портрет' },
]

export default function Header({ screen, onNavigate, onSandbox, onOpenCode, canReturnToResults }) {
  const stepIndex = STEPS.findIndex((s) => s.id === screen)
  const isSandbox = screen === 'sandbox'

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2.5 text-left focus:outline-none"
          aria-label="На главную"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-white">
            <Compass className="h-5 w-5" strokeWidth={1.8} />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-ink">20 осей</span>
            <span className="hidden text-[11px] text-muted sm:block">карта взглядов без ярлыков</span>
          </span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {canReturnToResults && screen !== 'results' && (
            <button type="button" onClick={() => onNavigate('results')} className="btn-quiet hidden md:inline-flex">
              <ArrowLeft className="h-4 w-4" /> К портрету
            </button>
          )}
          <button
            type="button"
            onClick={onOpenCode}
            className="btn-quiet px-2 sm:px-3"
            title="Вставить код профиля"
          >
            <KeyRound className="h-4 w-4" />
            <span className="hidden lg:inline">Код профиля</span>
          </button>
          <button
            type="button"
            onClick={onSandbox}
            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition sm:px-3.5 sm:text-sm ${
              isSandbox
                ? 'border-ink bg-ink text-white'
                : 'border-line bg-white text-ink hover:border-[#C9D3DC] hover:bg-[#FAFBFC]'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden sm:inline">Режим песочницы</span>
            <span className="sm:hidden">Песочница</span>
            <span className={`hidden text-[11px] md:inline ${isSandbox ? 'text-white/70' : 'text-muted'}`}>
              (20 осей)
            </span>
          </button>
        </div>
      </div>

      {/* Прогресс по этапам */}
      <div className="border-t border-line/70 bg-canvas/60">
        <div className="mx-auto max-w-6xl px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {STEPS.map((step, index) => {
              const done = !isSandbox && stepIndex > index
              const active = !isSandbox && stepIndex === index
              return (
                <React.Fragment key={step.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(step.id)}
                    className="group flex min-w-0 items-center gap-1.5 text-left focus:outline-none"
                    title={step.label}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold transition ${
                        active
                          ? 'bg-ink text-white'
                          : done
                            ? 'bg-poleA/15 text-poleA-deep'
                            : 'bg-line text-muted'
                      }`}
                    >
                      {index + 1}
                    </span>
                    <span
                      className={`truncate text-[11px] font-medium transition sm:text-xs ${
                        active ? 'text-ink' : done ? 'text-muted group-hover:text-ink' : 'text-muted/70'
                      }`}
                    >
                      {step.label}
                    </span>
                  </button>
                  {index < STEPS.length - 1 && (
                    <div className="h-[2px] min-w-[8px] flex-1 rounded-full bg-line">
                      <div
                        className="h-full rounded-full bg-poleA transition-all duration-500"
                        style={{ width: done || active ? '100%' : '0%' }}
                      />
                    </div>
                  )}
                </React.Fragment>
              )
            })}
            {isSandbox && (
              <span className="ml-2 rounded-full bg-poleA-soft px-2.5 py-0.5 text-[11px] font-medium text-poleA-deep">
                Песочница
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

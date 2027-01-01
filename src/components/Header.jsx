import React from 'react'
import { Sun, Moon, SlidersHorizontal, KeyRound, ArrowLeft } from 'lucide-react'

export const STEPS = [
  { id: 'landing', label: 'Старт' },
  { id: 'self', label: 'Самооценка' },
  { id: 'quiz', label: '20 осей' },
  { id: 'concepts', label: 'Концепты' },
  { id: 'results', label: 'Портрет' },
]

export default function Header({
  screen,
  onNavigate,
  onSandbox,
  onOpenCode,
  canReturnToResults,
  theme,
  onToggleTheme,
}) {
  const stepIndex = STEPS.findIndex((s) => s.id === screen)
  const isSandbox = screen === 'sandbox'
  const isDark = theme === 'dark'

  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-paper">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 py-2.5">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="group flex items-center gap-2.5 text-left"
            aria-label="На главную"
          >
            <span className="flex h-9 w-9 items-center justify-center bg-ink text-[13px] font-bold leading-none text-paper transition-colors group-hover:bg-accent group-hover:text-[#12100e]">
              20
            </span>
            <span className="leading-none">
              <span className="block text-[15px] font-bold uppercase tracking-swiss text-ink">
                20 осей
              </span>
              <span className="mt-1 hidden text-[9px] font-bold uppercase tracking-[0.22em] text-muted sm:block">
                карта взглядов без ярлыков
              </span>
            </span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {canReturnToResults && screen !== 'results' && (
              <button
                type="button"
                onClick={() => onNavigate('results')}
                className="hidden items-center gap-1.5 border-2 border-line px-2.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-paper md:inline-flex"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> К портрету
              </button>
            )}

            <button
              type="button"
              onClick={onOpenCode}
              className="inline-flex items-center gap-1.5 border-2 border-line px-2 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-paper sm:px-2.5"
              title="Вставить или скопировать код профиля"
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">Код профиля</span>
            </button>

            <button
              type="button"
              onClick={onSandbox}
              className={`inline-flex items-center gap-1.5 border-2 border-line px-2.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors sm:px-3 ${
                isSandbox
                  ? 'bg-accent text-[#12100e]'
                  : 'bg-transparent text-ink hover:bg-ink hover:text-paper'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Режим песочницы (20 осей)</span>
              <span className="sm:hidden">Песочница</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="flex h-[34px] w-[34px] items-center justify-center border-2 border-line text-ink transition-colors hover:bg-ink hover:text-paper"
              aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
              title={isDark ? 'Светлая тема' : 'Тёмная тема'}
            >
              {isDark ? <Sun className="h-4 w-4" strokeWidth={2} /> : <Moon className="h-4 w-4" strokeWidth={2} />}
            </button>
          </div>
        </div>
      </div>

      {/* Прогресс по этапам — плоская шкала с номерами */}
      <div className="border-t-2 border-line">
        <div className="mx-auto max-w-[1180px]">
          <div className="grid grid-cols-5 divide-x-2 divide-line border-line">
            {STEPS.map((step, index) => {
              const done = !isSandbox && stepIndex > index
              const active = !isSandbox && stepIndex === index
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onNavigate(step.id)}
                  className={`flex items-center gap-1.5 px-2 py-2 text-left transition-colors sm:gap-2 sm:px-3 ${
                    active
                      ? 'bg-ink text-paper'
                      : done
                        ? 'bg-surface text-ink hover:bg-accent hover:text-[#12100e]'
                        : 'text-muted hover:bg-surface hover:text-ink'
                  }`}
                  title={step.label}
                >
                  <span
                    className={`num text-[9px] font-bold tabular-nums ${
                      active ? 'text-accent' : done ? 'text-poleA-deep' : 'text-muted'
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span className="truncate text-[9px] font-bold uppercase tracking-[0.1em] sm:text-[10px]">
                    {step.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {isSandbox && (
        <div className="border-t-2 border-line bg-accent px-4 py-1 text-center text-[9px] font-bold uppercase tracking-[0.24em] text-[#12100e] sm:px-6">
          Режим песочницы · расчёт в реальном времени
        </div>
      )}
    </header>
  )
}

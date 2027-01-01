import React from "react";
import {
  Sun,
  Moon,
  SlidersHorizontal,
  KeyRound,
  ArrowLeft,
} from "lucide-react";

export const STEPS = [
  { id: "landing", label: "Старт" },
  { id: "self", label: "Самооценка" },
  { id: "quiz", label: "20 осей" },
  { id: "concepts", label: "Концепты" },
  { id: "results", label: "Портрет" },
];

export default function Header({
  screen,
  onNavigate,
  onSandbox,
  onOpenCode,
  canReturnToResults,
  theme,
  onToggleTheme,
}) {
  const stepIndex = STEPS.findIndex((s) => s.id === screen);
  const isSandbox = screen === "sandbox";
  const isDark = theme === "dark";

  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-paper/50 backdrop-blur-2xl">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 py-2.5">
          <button
            type="button"
            onClick={() => onNavigate("landing")}
            className="group flex items-center gap-2.5 text-left"
            aria-label="На главную"
          >
            <span className="flex h-9 w-9 items-center justify-center bg-violet text-[13px] font-bold leading-none text-violetOn transition-colors group-hover:bg-poleB group-hover:text-violetOn">
              20
            </span>
            <span className="leading-none">
              <span className="block text-[16px] font-semibold tracking-tight text-ink">
                20 осей
              </span>
              <span className="mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.18em] text-muted sm:block">
                карта взглядов без ярлыков
              </span>
            </span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {canReturnToResults && screen !== "results" && (
              <button
                type="button"
                onClick={() => onNavigate("results")}
                className="hidden items-center gap-1.5 border-2 border-line px-2.5 py-2 text-[11px] font-semibold text-ink transition-colors hover:bg-ink hover:text-paper md:inline-flex"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> К портрету
              </button>
            )}

            <button
              type="button"
              onClick={onOpenCode}
              className="inline-flex items-center gap-1.5 border-2 border-line px-2 py-2 text-[11px] font-semibold text-ink transition-colors hover:bg-ink hover:text-paper sm:px-2.5"
              title="Вставить или скопировать код профиля"
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">Код профиля</span>
            </button>

            <button
              type="button"
              onClick={onSandbox}
              className={`inline-flex items-center gap-1.5 border-2 border-line px-2.5 py-2 text-[11px] font-semibold transition-colors sm:px-3 ${
                isSandbox
                  ? "bg-accent text-ink"
                  : "bg-transparent text-ink hover:bg-ink hover:text-paper"
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                Режим песочницы (20 осей)
              </span>
              <span className="sm:hidden">Песочница</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="flex h-[34px] w-[34px] items-center justify-center border-2 border-line text-ink transition-all duration-200 hover:bg-ink hover:text-paper active:scale-95"
              aria-label={
                isDark ? "Включить светлую тему" : "Включить тёмную тему"
              }
              title={isDark ? "Светлая тема" : "Тёмная тема"}
            >
              {
                isDark ? (
                  <Sun className="h-4 w-4 transition-transform duration-300" strokeWidth={2} />
                ) : (
                  <Moon className="h-4 w-4 transition-transform duration-300" strokeWidth={2} />
                )
              }
            </button>
          </div>
        </div>
      </div>

      {/* Прогресс по этапам — плоская шкала с номерами */}
      <div className="border-t-2 border-line bg-surface/25 backdrop-blur-xl">
        <div className="mx-auto max-w-[1180px]">
          <div className="grid grid-cols-5 divide-x-2 divide-line border-line">
            {STEPS.map((step, index) => {
              const done = !isSandbox && stepIndex > index;
              const active = !isSandbox && stepIndex === index;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onNavigate(step.id)}
                  className={`flex items-center gap-1.5 px-2 py-2 text-left transition-colors sm:gap-2 sm:px-3 ${
                    active
                      ? "bg-ink text-paper"
                      : done
                        ? "bg-surface text-ink hover:bg-accent hover:text-ink"
                        : "text-muted hover:bg-surface hover:text-ink"
                  }`}
                  title={step.label}
                >
                  <span
                    className={`num text-[9px] font-bold tabular-nums ${
                      active
                        ? "text-paper/70"
                        : done
                          ? "text-poleA-deep"
                          : "text-muted"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span className="truncate text-[10px] font-medium transition-colors sm:text-[11px]">
                    {step.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {isSandbox && (
        <div className="border-t-2 border-line bg-accent px-4 py-1 text-center text-[10px] font-semibold text-ink sm:px-6">
          Режим песочницы · расчёт в реальном времени
        </div>
      )}
    </header>
  );
}

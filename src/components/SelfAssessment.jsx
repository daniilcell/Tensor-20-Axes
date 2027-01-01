import React from "react";
import { ArrowRight, ArrowLeft, RotateCcw } from "lucide-react";
import { SELF_SPHERES } from "../data/axes.js";
import Spectrum from "./Spectrum.jsx";
import { toneAt } from "./tones.js";

const TRACK =
  "linear-gradient(90deg, rgb(var(--pole-a)) 0 50%, rgb(var(--pole-b)) 50% 100%)";

export default function SelfAssessment({ ratings, onChange, onBack, onNext }) {
  const setRating = (id, value) => onChange({ ...ratings, [id]: value });

  return (
    <div className="space-y-6 animate-fadeUp">
      <div className="border-2 border-line bg-surface/45 backdrop-blur-2xl">
        <Spectrum />
        <div className="grid lg:grid-cols-[1.3fr_0.7fr]">
          <div className="border-line p-6 sm:p-8 lg:border-r-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="border-2 border-line bg-accent px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                Шаг 1 / 3
              </span>
              <span className="kicker">До теста</span>
            </div>
            <h1 className="mt-5 max-w-xl text-[30px] font-bold leading-tight tracking-tight text-ink sm:text-[40px]">
              Кто я,
              <br />
              по моему мнению?
            </h1>
            <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-muted">
              Оцените свои взгляды до начала теста. Здесь нет верных ответов:
              потом мы сравним эту самооценку с тем, что покажут ваши ответы на
              вопросы.
            </p>
          </div>

          <div className="grain mesh-paper flex flex-col justify-between p-6">
            <span className="relative z-[2] text-[10px] font-bold uppercase tracking-[0.2em] text-ink">
              Шкала 1 – 10
            </span>
            <div className="relative z-[2] mt-6 space-y-2">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
                <span className="h-3 w-3 bg-poleA" /> 1 — левый край
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
                <span className="h-3 w-3 bg-poleB" /> 10 — правый край
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-2 border-line">
        {SELF_SPHERES.map((sphere, index) => {
          const value = ratings[sphere.id] ?? 5;
          return (
            <div
              key={sphere.id}
              className="border-line p-5 sm:p-6 [&:not(:last-child)]:border-b-2"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span
                    className={`num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border-2 border-line text-[10px] font-bold tabular-nums ${toneAt(index)}`}
                  >
                    {index + 1}
                  </span>
                  <h2 className="text-[15px] font-semibold text-ink">
                    {sphere.title}
                  </h2>
                </div>
                <div className="flex items-baseline gap-1 border-2 border-line px-2 py-1">
                  <span className="num text-lg font-bold leading-none tabular-nums text-ink">
                    {value}
                  </span>
                  <span className="text-[10px] font-bold text-muted">/10</span>
                </div>
              </div>

              <div className="mt-4">
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={value}
                  onChange={(e) => setRating(sphere.id, Number(e.target.value))}
                  style={{ background: TRACK }}
                  aria-label={sphere.title}
                />
                {/* Плоская шкала-линейка */}
                <div className="grid grid-cols-10 border-2 border-t-0 border-line">
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(sphere.id, n)}
                      aria-label={`${sphere.title}: ${n}`}
                      className={`num h-6 border-line text-[10px] font-bold tabular-nums transition duration-150 active:translate-y-px [&:not(:last-child)]:border-r-2 ${
                        n === value
                          ? "bg-ink text-paper"
                          : "bg-surface text-muted hover:bg-accent hover:text-ink"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-0 border-2 border-line sm:grid-cols-2">
                <div className="border-line bg-poleA-tint p-3 sm:border-r-2">
                  <div className="num text-[10px] font-bold uppercase tracking-[0.14em] text-poleA-deep">
                    1 · Левый край
                  </div>
                  <div className="mt-1 text-[11px] leading-snug text-ink">
                    {sphere.low}
                  </div>
                </div>
                <div className="border-line bg-poleB-tint p-3 [&:not(:first-child)]:border-t-2 sm:[&:not(:first-child)]:border-t-0">
                  <div className="num text-[10px] font-bold uppercase tracking-[0.14em] text-poleB-deep">
                    10 · Правый край
                  </div>
                  <div className="mt-1 text-[11px] leading-snug text-ink">
                    {sphere.high}
                  </div>
                </div>
              </div>
            </div>
          );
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
            className="btn-secondary"
          >
            <RotateCcw className="h-3.5 w-3.5" /> По 5/10
          </button>
          <button type="button" onClick={onNext} className="btn-primary">
            Перейти к тесту <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

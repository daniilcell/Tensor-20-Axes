import React, { useMemo } from "react";
import { SlidersHorizontal, RotateCcw, ArrowRight, Share2 } from "lucide-react";
import { AXES, BLOCKS } from "../data/axes.js";
import { analyzeProfile, encodeProfile } from "../engine/score.js";
import Spectrum from "./Spectrum.jsx";
import { toneAt } from "./tones.js";

export default function Sandbox({ axes, onChange, onApply, onOpenCode }) {
  const result = useMemo(() => analyzeProfile(axes), [axes]);
  const setAxis = (axisId, value) => {
    const next = [...axes];
    next[axisId - 1] = Number(value);
    onChange(next);
  };

  return (
    <div className="space-y-5 animate-fadeUp">
      <div className="border-2 border-line bg-surface/45 backdrop-blur-2xl">
        <Spectrum />
        <div className="grid lg:grid-cols-[1.3fr_0.7fr]">
          <div className="border-line p-5 sm:p-7 lg:border-r-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="border-2 border-line bg-accent px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                Песочница · 20 осей
              </span>
              <span className="kicker">пересчёт в реальном времени</span>
            </div>
            <h1 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-ink sm:text-[36px]">
              Настройте
              <br />
              шкалы вручную
            </h1>
            <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-muted">
              Двигайте шкалы от 0% (полюс А) к 100% (полюс Б) — портрет,
              ближайшая идеология и название пересчитываются сразу. Удобно
              проверить устойчивость результата или сравнить гипотетические
              позиции.
            </p>
          </div>

          <div className="grain mesh-teal relative flex min-h-[180px] flex-col justify-between p-5">
            <span className="relative z-[2] w-fit bg-[#241f18] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E4DED1]">
              Живой портрет
            </span>
            <p className="relative z-[2] mt-6 w-fit bg-[#241f18] p-3 text-[12px] font-semibold leading-tight text-[#E4DED1]">
              {result.title}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="border-2 border-line bg-surface/40 backdrop-blur-2xl">
          {BLOCKS.map((block) => (
            <section
              key={block.id}
              className="border-line p-4 sm:p-5 [&:not(:last-child)]:border-b-2"
            >
              <div className="mb-4 flex items-baseline justify-between gap-2 border-b-2 border-line pb-2">
                <div className="flex items-baseline gap-2">
                  <span
                    className={`num px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${toneAt(block.id - 1)}`}
                  >
                    {String(block.id).padStart(2, "0")}
                  </span>
                  <h2 className="text-[13px] font-semibold text-ink">
                    {block.title}
                  </h2>
                </div>
                <span className="hidden text-[9px] uppercase tracking-[0.08em] text-muted sm:block">
                  {block.subtitle}
                </span>
              </div>

              <div className="space-y-4">
                {AXES.filter((axis) => axis.block === block.id).map((axis) => {
                  const value = Math.round(axes[axis.id - 1]);
                  const left = 100 - value;
                  return (
                    <div key={axis.id}>
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`axis-${axis.id}`}
                          className="flex items-baseline gap-1.5 text-[12px] font-medium text-ink"
                        >
                          <span className="num text-muted">
                            {String(axis.id).padStart(2, "0")}
                          </span>
                          {axis.name}
                        </label>
                        <span className="num border-2 border-line px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-ink">
                          {value}
                        </span>
                      </div>

                      <div className="mt-1.5">
                        <input
                          id={`axis-${axis.id}`}
                          type="range"
                          min="0"
                          max="100"
                          step="1"
                          value={value}
                          onChange={(e) => setAxis(axis.id, e.target.value)}
                          style={{
                            background: `linear-gradient(90deg, rgb(var(--pole-a)) 0 ${left}%, rgb(var(--pole-b)) ${left}% 100%)`,
                          }}
                        />
                      </div>

                      <div className="mt-1 flex items-start justify-between gap-3 text-[10px] font-medium leading-tight">
                        <span className="max-w-[48%] text-poleA-deep">
                          {left}% · {axis.poleA.label}
                        </span>
                        <span className="max-w-[48%] text-right text-poleB-deep">
                          {value}% · {axis.poleB.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="border-2 border-line bg-ink text-paper">
            <div className="flex items-center justify-between border-b-2 border-paper/25 px-4 py-2.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/70">
                Живой расчёт
              </span>
              <SlidersHorizontal className="h-3.5 w-3.5" />
            </div>

            <div className="p-4">
              <h2 className="text-[15px] font-semibold leading-snug">
                {result.title}
              </h2>

              <div className="mt-4 space-y-0 border-2 border-paper/25">
                <div className="flex items-center justify-between gap-2 border-b-2 border-paper/25 px-2.5 py-2 text-[10px]">
                  <span className="text-paper/60">Ближайшая</span>
                  <span className="num font-bold tabular-nums text-paper">
                    {result.primary.match}%
                  </span>
                </div>
                <div className="px-2.5 py-2 text-[11px] font-semibold">
                  {result.primary.ideology.title}
                </div>
                <div className="flex items-center justify-between gap-2 border-t-2 border-paper/25 px-2.5 py-2 text-[10px]">
                  <span className="text-paper/60">Альтернатива</span>
                  <span className="num font-bold tabular-nums">
                    {result.alternative.match}%
                  </span>
                </div>
                <div className="border-t-2 border-paper/25 px-2.5 py-2 text-[11px] font-semibold">
                  {result.alternative.ideology.title}
                </div>
              </div>

              <p className="mt-3 text-[10px] leading-relaxed text-paper/70">
                {result.primary.ideology.description}
              </p>

              <div className="mt-4 space-y-1.5">
                <button
                  type="button"
                  onClick={onApply}
                  className="flex w-full items-center justify-center gap-2 border-2 border-paper bg-accent px-3 py-2.5 text-[11px] font-semibold text-ink transition-colors hover:bg-paper hover:text-ink"
                >
                  Открыть полный портрет <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onOpenCode}
                  className="flex w-full items-center justify-center gap-2 border-2 border-paper bg-transparent px-3 py-2.5 text-[11px] font-semibold text-paper transition-colors hover:bg-paper hover:text-ink"
                >
                  <Share2 className="h-3.5 w-3.5" /> Код профиля
                </button>
                <button
                  type="button"
                  onClick={() => onChange(Array(20).fill(50))}
                  className="flex w-full items-center justify-center gap-2 border-2 border-paper/40 bg-transparent px-3 py-2.5 text-[11px] font-semibold text-paper/80 transition-colors hover:bg-paper hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Сбросить к 50%
                </button>
              </div>

              <div className="mt-4 break-all border-t-2 border-paper/25 pt-2.5 font-mono text-[9px] leading-tight text-paper/60">
                {encodeProfile(axes)}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

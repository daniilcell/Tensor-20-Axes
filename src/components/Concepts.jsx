import React from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { CONCEPTS } from "../data/concepts.js";
import Spectrum from "./Spectrum.jsx";
import { toneAt } from "./tones.js";

const TRACK =
  "linear-gradient(90deg, rgb(var(--pole-a)) 0 50%, rgb(var(--pole-b)) 50% 100%)";

export default function Concepts({ ratings, onChange, onBack, onFinish }) {
  const setEntry = (id, patch) =>
    onChange({ ...ratings, [id]: { ...ratings[id], ...patch } });
  const filled = CONCEPTS.filter(
    (c) => ratings[c.id]?.unknown || typeof ratings[c.id]?.rating === "number",
  ).length;

  return (
    <div className="space-y-5 animate-fadeUp">
      <div className="border-2 border-line bg-surface/45 backdrop-blur-2xl">
        <Spectrum />
        <div className="grid lg:grid-cols-[1.25fr_0.75fr]">
          <div className="border-line p-5 sm:p-7 lg:border-r-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="border-2 border-line bg-accent px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                Шаг 3 / 3
              </span>
              <span className="kicker">16 понятий</span>
            </div>
            <h1 className="mt-4 text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[34px]">
              Отношение
              <br />к концептам
            </h1>
            <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-muted">
              Перед каждым понятием — простое определение без оценок. Поставьте
              оценку от 1 до 10 или отметьте «Незнакомый термин». Позже мы
              сравним эти оценки с вашими ответами.
            </p>
          </div>

          <div className="grain mesh-teal relative flex min-h-[180px] flex-col justify-between p-5 sm:p-6">
            <div className="relative z-[2] flex items-start justify-between gap-2">
              <span className="bg-[#241f18] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E4DED1]">
                Оценено
              </span>
              <span className="num bg-[#241f18] px-2 py-1 text-[10px] font-semibold tabular-nums text-[#E4DED1]">
                {String(filled).padStart(2, "0")}/{CONCEPTS.length}
              </span>
            </div>
            <div className="relative z-[2] mt-8 w-fit space-y-1.5 bg-[#241f18] p-2.5 text-[10px] text-[#E4DED1]">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 border-2 border-[#E4DED1]" /> 1 — резко
                против
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 border-2 border-[#E4DED1] bg-[#E4DED1]" />{" "}
                10 — поддерживаю
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="stagger grid gap-[2px] border-2 border-line bg-line lg:grid-cols-2">
        {CONCEPTS.map((concept, index) => {
          const entry = ratings[concept.id] || {};
          const unknown = Boolean(entry.unknown);
          const value = entry.rating ?? 5;
          return (
            <div key={concept.id} className="bg-surface/85 p-4 backdrop-blur-md sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span
                    className={`num mt-0.5 px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${toneAt(index)}`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-[14px] font-semibold leading-tight text-ink">
                    {concept.term}
                  </h2>
                </div>
                <span
                  className={`num shrink-0 border-2 border-line px-2 py-0.5 text-[13px] font-bold tabular-nums ${
                    unknown ? "text-muted" : "text-ink"
                  }`}
                >
                  {unknown ? "—" : value}
                </span>
              </div>

              <p className="mt-2.5 text-[12px] leading-relaxed text-muted">
                {concept.definition}
              </p>

              <div className={`mt-3.5 ${unknown ? "opacity-35" : ""}`}>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={value}
                  disabled={unknown}
                  onChange={(e) =>
                    setEntry(concept.id, {
                      rating: Number(e.target.value),
                      unknown: false,
                    })
                  }
                  style={{ background: TRACK }}
                  aria-label={`Оценка термина ${concept.term}`}
                />
                <div className="grid grid-cols-10 border-2 border-t-0 border-line">
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      disabled={unknown}
                      onClick={() =>
                        setEntry(concept.id, { rating: n, unknown: false })
                      }
                      aria-label={`${concept.term}: ${n}`}
                      className={`num h-5 border-line text-[9px] font-bold tabular-nums transition duration-150 active:translate-y-px [&:not(:last-child)]:border-r-2 ${
                        !unknown && n === value
                          ? "bg-ink text-paper"
                          : "bg-surface text-muted hover:bg-accent hover:text-ink"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setEntry(concept.id, { unknown: !unknown })}
                aria-pressed={unknown}
                className="mt-2.5 inline-flex items-center gap-2 text-[11px] text-muted transition duration-150 hover:text-ink"
              >
                <span
                  className={`flex h-3.5 w-3.5 items-center justify-center border-2 border-line ${
                    unknown ? "bg-ink text-paper" : "bg-transparent"
                  }`}
                >
                  {unknown && <Check className="h-2.5 w-2.5" strokeWidth={4} />}
                </span>
                Незнакомый термин
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="btn-secondary">
          <ArrowLeft className="h-4 w-4" /> К вопросам
        </button>
        <button type="button" onClick={onFinish} className="btn-primary">
          <Check className="h-4 w-4" /> Построить портрет{" "}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

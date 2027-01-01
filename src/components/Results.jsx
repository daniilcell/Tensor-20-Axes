import React, { useMemo, useState } from "react";
import {
  Share2,
  Copy,
  SlidersHorizontal,
  Check,
  Layers,
  Wallet,
  Users,
  Landmark,
  Cpu,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";
import { AxisBlocks } from "./AxisBar.jsx";
import Spectrum from "./Spectrum.jsx";
import {
  analyzeProfile,
  computeExpectationGaps,
  computeConceptMatches,
  encodeProfile,
} from "../engine/score.js";

const BULLET_ICONS = {
  economy: Wallet,
  society: Users,
  power: Landmark,
  tech: Cpu,
};

const SECTION_TONES = {
  "01": "bg-poleA text-paper",
  "02": "bg-poleB text-paper",
  "03": "bg-violet text-violetOn",
};

function SectionHead({ index, title, hint }) {
  return (
    <div className="mb-3 flex flex-wrap items-end justify-between gap-2 border-b-2 border-line pb-2">
      <div className="flex items-baseline gap-2">
        <span
          className={`num px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
            SECTION_TONES[index] || "bg-ink text-paper"
          }`}
        >
          {index}
        </span>
        <h2 className="text-[15px] font-semibold text-ink">{title}</h2>
      </div>
      {hint && (
        <span className="text-[10px] uppercase tracking-[0.1em] text-muted">
          {hint}
        </span>
      )}
    </div>
  );
}

export default function Results({
  axes,
  selfRatings,
  conceptRatings,
  onSandbox,
  onRestart,
  isGuest = false,
}) {
  const [copied, setCopied] = useState(null);
  const result = useMemo(() => analyzeProfile(axes), [axes]);
  const gaps = useMemo(
    () => computeExpectationGaps(axes, selfRatings),
    [axes, selfRatings],
  );
  const concepts = useMemo(
    () => computeConceptMatches(axes, conceptRatings),
    [axes, conceptRatings],
  );
  const dissonances = concepts.filter((c) => c.dissonance);
  const highlightedGaps = gaps.filter((g) => g.highlight);
  const code = encodeProfile(axes);

  const copyText = async (text, kind) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(kind);
    window.setTimeout(() => setCopied(null), 2400);
  };

  const shareUrl = `${window.location.origin}${window.location.pathname}#profile=${code}`;

  return (
    <div className="space-y-7 animate-fadeUp">
      {/* Главный результат */}
      <section className="border-2 border-line bg-surface/55 backdrop-blur-2xl">
        <Spectrum />

        <div className="grid lg:grid-cols-[1.35fr_0.65fr]">
          <div className="border-line p-5 sm:p-8 lg:border-r-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="border-2 border-line bg-accent px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                {isGuest ? "Загруженный профиль" : "Портрет по 20 осям"}
              </span>
              <span className="kicker">
                Код {code.slice(0, 6)}…{code.slice(-4)}
              </span>
            </div>

            <h1 className="mt-5 max-w-3xl text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[36px]">
              {result.title}
            </h1>

            <div className="mt-6 grid border-2 border-line sm:grid-cols-2">
              <div className="border-line bg-poleA-tint p-3.5 sm:border-r-2">
                <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-poleA-deep">
                  Ближайшая ветвь
                </div>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-semibold leading-tight text-ink">
                    {result.primary.ideology.title}
                  </span>
                  <span className="num text-2xl font-bold leading-none tabular-nums text-ink">
                    {result.primary.match}%
                  </span>
                </div>
              </div>
              <div className="border-line bg-poleB-tint p-3.5 [&:not(:first-child)]:border-t-2 sm:[&:not(:first-child)]:border-t-0">
                <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-poleB-deep">
                  Альтернатива
                </div>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-semibold leading-tight text-ink">
                    {result.alternative.ideology.title}
                  </span>
                  <span className="num text-2xl font-bold leading-none tabular-nums text-ink">
                    {result.alternative.match}%
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-4 max-w-2xl text-[12px] leading-relaxed text-muted">
              {result.primary.ideology.description} Совпадение — это близость
              вашего вектора из 20 осей к эталонной позиции, а не ярлык.
            </p>

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between border-b-2 border-line pb-1.5">
                <span className="text-[11px] font-semibold text-ink">
                  Перевод на обычный язык
                </span>
                <span className="text-[9px] uppercase tracking-[0.12em] text-muted">
                  4 сферы
                </span>
              </div>
              <div className="stagger grid gap-[2px] border-2 border-line bg-line sm:grid-cols-2">
                {result.bullets.map((bullet) => {
                  const Icon = BULLET_ICONS[bullet.key];
                  return (
                    <div key={bullet.key} className="bg-surface/85 p-3.5 backdrop-blur-md">
                      <div className="flex items-center gap-1.5">
                        <Icon
                          className="h-3.5 w-3.5 text-poleA-deep"
                          strokeWidth={2}
                        />
                        <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-ink">
                          {bullet.label}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                        {bullet.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Сайдбар с действиями и графиком */}
          <div className="flex flex-col">
            <div className="grain mesh-amber relative flex min-h-[150px] flex-col justify-between p-5 text-[#241f18]">
              <span className="relative z-[2] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#241f18]">
                Индекс совпадения
              </span>
              <div className="relative z-[2] flex items-end justify-between">
                <span className="num text-[54px] font-bold leading-none tracking-tightest">
                  {result.primary.match}
                </span>
                <span className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em]">
                  /100
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-3 border-t-2 border-line p-4">
              <div>
                <div className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted">
                  Код профиля
                </div>
                <div className="mt-1 break-all font-mono text-[11px] leading-tight text-ink">
                  {code}
                </div>
              </div>
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={onSandbox}
                  className="btn-primary w-full"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" /> Открыть в
                  симуляторе
                </button>
                <button
                  type="button"
                  onClick={() => copyText(shareUrl, "link")}
                  className="btn-secondary w-full"
                >
                  {copied === "link" ? (
                    <Check className="h-3.5 w-3.5 text-poleA-deep" />
                  ) : (
                    <Share2 className="h-3.5 w-3.5" />
                  )}
                  {copied === "link"
                    ? "Ссылка скопирована"
                    : "Поделиться ссылкой"}
                </button>
                <button
                  type="button"
                  onClick={() => copyText(code, "code")}
                  className="btn-secondary w-full"
                >
                  {copied === "code" ? (
                    <Check className="h-3.5 w-3.5 text-poleA-deep" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copied === "code"
                    ? "Код скопирован"
                    : "Скопировать код профиля"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01 — 20 шкал */}
      <section>
        <SectionHead
          index="01"
          title="20 шкал по 5 блокам"
          hint="нажмите на название оси для пояснения"
        />
        <AxisBlocks axes={axes} />
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-[9px] font-bold uppercase tracking-[0.12em] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-poleA" /> 0% — полюс А
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-poleB" /> 100% — полюс Б
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3 w-3" /> 5 блоков × 4 оси
          </span>
        </div>
      </section>

      {/* 02 — Ожидание vs Реальность */}
      <section>
        <SectionHead
          index="02"
          title="Ожидание vs Реальность"
          hint="порог расхождения 2,5 балла"
        />
        <div className="border-2 border-line bg-surface/55 backdrop-blur-2xl">
          {isGuest ? (
            <div className="p-5 text-[13px] leading-relaxed text-muted">
              Для сравнения с самооценкой пройдите тест на этом устройстве —
              загруженный по коду профиль содержит только 20 значений осей.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-[1fr_auto_auto] border-b-2 border-line px-4 py-2 text-[9px] font-bold uppercase tracking-[0.14em] text-muted sm:grid-cols-[1.4fr_auto_auto_auto]">
                <span>Сфера</span>
                <span className="px-3 text-right">Самооценка</span>
                <span className="px-3 text-right">По ответам</span>
                <span className="hidden px-3 text-right sm:block">Разница</span>
              </div>

              {gaps.map((gap) => (
                <div
                  key={gap.sphere.id}
                  className={`border-b-2 border-line last:border-b-0 ${
                    gap.highlight ? "bg-poleB-tint" : ""
                  }`}
                >
                  <div className="grid grid-cols-[1fr_auto_auto] items-center px-4 py-3 sm:grid-cols-[1.4fr_auto_auto_auto]">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] font-semibold text-ink">
                        {gap.sphere.title}
                      </span>
                      {gap.highlight && (
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-poleB-deep" />
                      )}
                    </div>
                    <span className="num px-3 text-right text-[12px] font-bold tabular-nums text-ink">
                      {gap.self}/10
                    </span>
                    <span className="num px-3 text-right text-[12px] font-bold tabular-nums text-ink">
                      {gap.real}/10
                    </span>
                    <span
                      className={`num hidden px-3 text-right text-[12px] font-bold tabular-nums sm:block ${
                        gap.highlight ? "text-poleB-deep" : "text-muted"
                      }`}
                    >
                      {gap.diff > 0 ? `+${gap.diff}` : gap.diff}
                    </span>
                  </div>

                  <div className="grid gap-1 px-4 pb-3 sm:grid-cols-2 sm:gap-3">
                    <div>
                      <div className="mb-1 flex justify-between text-[8px] font-bold uppercase tracking-[0.12em] text-muted">
                        <span>я о себе</span>
                      </div>
                      <div className="flex h-2.5 border-2 border-line bg-surface">
                        <div
                          className="h-full bg-ink transition-[width] duration-500 ease-out"
                          style={{ width: `${gap.self * 10}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between text-[8px] font-bold uppercase tracking-[0.12em] text-muted">
                        <span>ответы</span>
                      </div>
                      <div className="flex h-2.5 border-2 border-line bg-surface">
                        <div
                          className={`h-full transition-[width] duration-500 ease-out ${gap.highlight ? "bg-poleB" : "bg-poleA"}`}
                          style={{ width: `${gap.real * 10}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {gap.highlight && (
                    <div className="border-t-2 border-line/40 px-4 py-2.5 text-[12px] leading-relaxed text-ink">
                      {gap.explanation}
                    </div>
                  )}
                </div>
              ))}

              <div className="border-t-2 border-line px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-muted">
                {highlightedGaps.length === 0
                  ? "Заметных расхождений между самооценкой и ответами нет"
                  : `Заметных расхождений: ${highlightedGaps.length} из 5 сфер`}
              </div>
            </>
          )}
        </div>
      </section>

      {/* 03 — Матрица концептов */}
      <section>
        <SectionHead
          index="03"
          title="Матрица концептов"
          hint="когнитивные диссонансы"
        />
        <div className="border-2 border-line bg-surface/55 backdrop-blur-2xl">
          {isGuest ? (
            <div className="p-5 text-[13px] leading-relaxed text-muted">
              Оценки терминов хранятся на устройстве и не передаются в коде
              профиля.
            </div>
          ) : (
            <>
              <div className="stagger grid gap-[2px] border-b-2 border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {concepts.map((item) => (
                  <div
                    key={item.concept.id}
                    className={`p-3 ${item.dissonance ? "bg-poleB-tint" : "bg-surface/85"}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[11px] font-semibold leading-tight text-ink">
                        {item.concept.term}
                      </span>
                      {item.dissonance && (
                        <AlertTriangle className="h-3 w-3 shrink-0 text-poleB-deep" />
                      )}
                    </div>
                    <div className="num mt-1.5 flex items-center justify-between text-[10px] tabular-nums text-muted">
                      {item.unknown ? (
                        <span>незнакомый</span>
                      ) : (
                        <>
                          <span>
                            оценка{" "}
                            <strong className="text-ink">{item.rating}</strong>
                          </span>
                          <span>
                            оси{" "}
                            <strong className="text-ink">{item.implied}</strong>
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between border-b-2 border-line pb-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
                    {dissonances.length > 0
                      ? `Расхождений: ${dissonances.length}`
                      : "Расхождений нет"}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.1em] text-muted">
                    порог 2,5 балла
                  </span>
                </div>

                {dissonances.length > 0 ? (
                  <div className="mt-2.5 space-y-0 border-2 border-line">
                    {dissonances.map((item, index) => (
                      <div
                        key={item.concept.id}
                        className={`flex gap-2.5 bg-poleB-tint/60 p-3 ${
                          index < dissonances.length - 1
                            ? "border-b-2 border-line"
                            : ""
                        }`}
                      >
                        <span className="num text-[10px] font-bold tabular-nums text-poleB-deep">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <p className="text-[12px] leading-relaxed text-ink">
                          {item.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2.5 text-[12px] leading-relaxed text-muted">
                    Оценки понятий согласованы с вашими ответами на вопросы.
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-line pt-4">
        <button type="button" onClick={onSandbox} className="btn-secondary">
          <SlidersHorizontal className="h-4 w-4" /> Покрутить оси вручную
        </button>
        <button type="button" onClick={onRestart} className="btn-quiet">
          <RotateCcw className="h-4 w-4" /> Пройти заново
        </button>
      </div>
    </div>
  );
}

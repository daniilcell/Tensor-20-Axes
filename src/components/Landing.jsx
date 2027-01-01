import React from "react";
import {
  ArrowRight,
  SlidersHorizontal,
  Scale,
  ListChecks,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { BLOCKS } from "../data/axes.js";
import Spectrum from "./Spectrum.jsx";
import { solidAt, toneAt } from "./tones.js";

const STEPS = [
  {
    icon: Scale,
    title: "Самооценка",
    text: "Пять шкал от 1 до 10: как вы сами описываете свои взгляды до теста.",
  },
  {
    icon: ListChecks,
    title: "Тест по 20 осям",
    text: "40 или 80 нейтральных утверждений. Согласие или несогласие — без «правильных» ответов.",
  },
  {
    icon: Layers,
    title: "Отношение к концептам",
    text: "16 понятий с простыми определениями: что вам близко, а что незнакомо.",
  },
];

export default function Landing({
  testLength,
  setTestLength,
  onStart,
  onSandbox,
}) {
  return (
    <div className="space-y-6 animate-fadeUp">
      {/* Hero: текст + графический блок */}
      <section className="border-2 border-line">
        <Spectrum />
        <div className="grid lg:grid-cols-[1.12fr_0.88fr]">
          <div className="border-line p-6 sm:p-10 lg:border-r-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="border-2 border-line bg-accent px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                20 осей · 5 блоков
              </span>
              <span className="kicker">Диагностика без ярлыков</span>
            </div>

            <h1 className="mt-6 text-[38px] font-bold leading-[0.98] tracking-tight text-ink sm:text-[60px]">
              Карта
              <br />
              взглядов
              <br />
              <span className="inline-block bg-ink px-2 text-paper">
                по 20 осям
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
              Вместо одного ярлыка — подробный портрет. Вопросы по экономике,
              обществу, власти, культуре и технологиям, сравнение с 15
              эталонными позициями и честная карта расхождений между самооценкой
              и ответами.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t-2 border-line pt-4 text-[10px] font-bold uppercase tracking-[0.14em]">
              <span className="inline-flex items-center gap-2 text-ink">
                <span className="h-3 w-3 bg-poleA" /> Полюс А · 0%
              </span>
              <span className="inline-flex items-center gap-2 text-ink">
                <span className="h-3 w-3 bg-poleB" /> Полюс Б · 100%
              </span>
              <span className="text-muted">Без партийных цветов</span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <button type="button" onClick={onStart} className="btn-primary">
                Начать анализ <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onSandbox}
                className="btn-secondary"
              >
                <SlidersHorizontal className="h-4 w-4" /> Открыть симулятор 20
                осей
              </button>
            </div>
          </div>

          {/* Плоский шумный градиент как графическая фигура */}
          <div className="grain mesh-gray relative flex min-h-[300px] flex-col justify-between p-6 text-[#241f18] lg:min-h-full">
            <div className="relative z-[2] flex items-start justify-between">
              <span className="text-[11px] font-semibold">
                Система координат
              </span>
              <span className="border-2 border-[#241f18] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em]">
                20 × 100
              </span>
            </div>

            <div className="relative z-[2] grid grid-cols-3 items-end gap-3">
              {[
                { n: "20", label: "осей" },
                { n: "15", label: "эталонов" },
                { n: "16", label: "концептов" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="num text-[44px] font-bold leading-none tracking-tightest sm:text-[56px]">
                    {item.n}
                  </div>
                  <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="relative z-[2] mt-6 border-2 border-[#241f18] bg-[#241f18] px-3 py-2 text-[#E4DED1]">
              <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.18em]">
                <span>Коллективизм</span>
                <span className="text-[#E4DED1]/70">→</span>
                <span>Рынок</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 шага */}
      <section className="stagger grid gap-[2px] border-2 border-line bg-line md:grid-cols-3">
        {STEPS.map((step, index) => (
          <div
            key={step.title}
            className="relative bg-paper/55 p-5 backdrop-blur-xl sm:p-6"
          >
            <span
              className={`absolute left-0 top-0 h-full w-1.5 ${solidAt(index)}`}
              aria-hidden="true"
            />
            <div className="flex items-center justify-between">
              <span
                className={`flex h-8 w-8 items-center justify-center ${toneAt(index)}`}
              >
                <step.icon className="h-4 w-4" strokeWidth={2} />
              </span>
              <span className="num text-[11px] font-bold tabular-nums text-muted">
                0{index + 1}
              </span>
            </div>
            <h2 className="mt-5 text-base font-semibold text-ink">
              {step.title}
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              {step.text}
            </p>
          </div>
        ))}
      </section>

      {/* Выбор длины + запуск */}
      <section className="border-2 border-line bg-surface/55 backdrop-blur-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-line px-5 py-3.5 sm:px-7">
          <h2 className="text-[13px] font-semibold text-ink">Длина теста</h2>
          <span className="text-[11px] text-muted">
            Прогресс сохраняется сам
          </span>
        </div>

        <div className="grid gap-[2px] bg-line sm:grid-cols-2">
          {[
            {
              id: "express",
              title: "Экспресс",
              count: "40",
              note: "по 2 вопроса на ось · ≈ 5 минут",
            },
            {
              id: "full",
              title: "Полный",
              count: "80",
              note: "по 4 вопроса на ось · ≈ 10 минут",
            },
          ].map((option) => {
            const selected = testLength === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setTestLength(option.id)}
                className={`flex items-start justify-between gap-4 px-5 py-5 text-left transition-colors sm:px-7 ${
                  selected ? "bg-accent text-ink" : "bg-surface hover:bg-paper"
                }`}
              >
                <span>
                  <span className="flex items-center gap-2">
                    <span
                      className={`h-3 w-3 border-2 ${
                        selected ? "border-ink bg-ink" : "border-line"
                      }`}
                    />
                    <span className="text-[13px] font-semibold">
                      {option.title}
                    </span>
                  </span>
                  <span
                    className={`mt-2 block text-[11px] ${selected ? "text-ink/70" : "text-muted"}`}
                  >
                    {option.note}
                  </span>
                </span>
                <span className="num text-[40px] font-bold leading-none tracking-tightest">
                  {option.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-line px-5 py-4 sm:px-7">
          <p className="max-w-md text-[11px] leading-relaxed text-muted">
            Ответы можно менять до самого конца — карта пересчитается
            автоматически.
          </p>
          <button type="button" onClick={onStart} className="btn-primary">
            Начать анализ <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Обзор блоков */}
      <section>
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-[13px] font-semibold text-ink">
            Структура карты
          </h2>
          <span className="text-[10px] uppercase tracking-[0.14em] text-muted">
            5 блоков · по 4 оси
          </span>
        </div>
        <div className="stagger grid gap-[2px] border-2 border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {BLOCKS.map((block) => (
            <div key={block.id} className="relative bg-surface/85 p-4 pt-5 backdrop-blur-md">
              <span
                className={`absolute left-0 top-0 h-1.5 w-full ${solidAt(block.id - 1)}`}
                aria-hidden="true"
              />
              <div className="num text-[11px] font-bold tabular-nums text-ink/70">
                0{block.id}
              </div>
              <div className="mt-2 text-[13px] font-semibold leading-snug text-ink">
                {block.title}
              </div>
              <div className="mt-1.5 text-[11px] leading-snug text-muted">
                {block.subtitle}
              </div>
            </div>
          ))}
        </div>
      </section>

      <p className="flex items-center gap-2 border-2 border-line px-4 py-3 text-[12px] text-muted">
        <ShieldCheck
          className="h-4 w-4 shrink-0 text-poleA-deep"
          strokeWidth={2}
        />
        Всё считается в браузере: без регистрации, серверов и передачи ответов
        третьим лицам
      </p>
    </div>
  );
}

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Flag, Check } from "lucide-react";
import { ANSWER_OPTIONS, getQuestionsForLength } from "../data/questions.js";
import { AXIS_BY_ID, BLOCKS } from "../data/axes.js";
import Spectrum from "./Spectrum.jsx";
import { toneAt } from "./tones.js";

const PAGE_SIZE = 5;

export default function Questionnaire({
  testLength,
  answers,
  onAnswer,
  onBack,
  onFinish,
}) {
  const questions = useMemo(
    () => getQuestionsForLength(testLength),
    [testLength],
  );
  const totalPages = Math.ceil(questions.length / PAGE_SIZE);
  const answeredCount = questions.filter(
    (q) => typeof answers[q.id] === "number",
  ).length;

  const [page, setPage] = useState(() => {
    const firstUnanswered = questions.findIndex(
      (q) => typeof answers[q.id] !== "number",
    );
    return firstUnanswered === -1 ? 0 : Math.floor(firstUnanswered / PAGE_SIZE);
  });
  const topRef = useRef(null);

  const clampedPage = Math.min(page, totalPages - 1);
  const pageQuestions = questions.slice(
    clampedPage * PAGE_SIZE,
    (clampedPage + 1) * PAGE_SIZE,
  );

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [clampedPage]);

  const goTo = (nextPage) =>
    setPage(Math.max(0, Math.min(totalPages - 1, nextPage)));

  const firstAxis = AXIS_BY_ID[pageQuestions[0]?.axisId];
  const currentBlock = BLOCKS.find((b) => b.id === firstAxis?.block);
  const progress = Math.round((answeredCount / questions.length) * 100);

  return (
    <div className="space-y-5 animate-fadeUp" ref={topRef}>
      <div className="border-2 border-line bg-surface/45 backdrop-blur-2xl">
        <Spectrum />
        <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-line p-5 sm:p-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="border-2 border-line bg-accent px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                Шаг 2 / 3
              </span>
              <span className="kicker">
                {testLength === "express"
                  ? "Экспресс · 40 вопросов"
                  : "Полный · 80 вопросов"}
              </span>
            </div>
            <h1 className="mt-4 text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[34px]">
              Отношение
              <br className="sm:hidden" /> к утверждениям
            </h1>
          </div>

          <div className="border-2 border-line px-3 py-2 text-right">
            <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-muted">
              Отвечено
            </div>
            <div className="num mt-0.5 text-2xl font-bold leading-none tabular-nums text-ink">
              {String(answeredCount).padStart(2, "0")}
              <span className="text-sm text-muted">/{questions.length}</span>
            </div>
          </div>
        </div>

        <div className="flex items-stretch border-b-2 border-line">
          <div className="flex-1 bg-surface/50">
            <div
              className="h-3 bg-poleA transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="num flex w-16 shrink-0 items-center justify-center border-l-2 border-line bg-surface text-[11px] font-bold tabular-nums text-ink">
            {progress}%
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-2.5 text-[11px] sm:px-7">
          <span className="text-muted">
            Блок {currentBlock?.id} ·{" "}
            <span className="text-ink">{currentBlock?.title}</span>
          </span>
          <span className="num tabular-nums text-muted">
            {String(clampedPage * PAGE_SIZE + 1).padStart(2, "0")}–
            {String(
              Math.min((clampedPage + 1) * PAGE_SIZE, questions.length),
            ).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="stagger space-y-3">
        {pageQuestions.map((q, i) => {
          const axis = AXIS_BY_ID[q.axisId];
          const selected = answers[q.id];
          const number = clampedPage * PAGE_SIZE + i + 1;
          return (
            <div key={q.id} className="border-2 border-line bg-surface/75 backdrop-blur-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-line px-4 py-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`num px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${toneAt(number - 1)}`}
                  >
                    {String(number).padStart(2, "0")}
                  </span>
                  <span className="text-[11px] text-muted">
                    Ось {axis.id} · {axis.name}
                  </span>
                </div>
                {typeof selected === "number" && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-poleA-deep">
                    <Check className="h-3 w-3" strokeWidth={3} /> ответ
                  </span>
                )}
              </div>

              <div className="p-4 sm:p-5">
                <p className="text-[15px] font-medium leading-relaxed text-ink sm:text-base">
                  {q.text}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-0 border-2 border-line sm:grid-cols-5">
                  {ANSWER_OPTIONS.map((option, index) => {
                    const active = selected === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => onAnswer(q.id, option.value)}
                        className={`flex items-center justify-between gap-2 px-3 py-2.5 text-left text-[12px] font-medium transition duration-150 active:translate-y-px sm:flex-col sm:items-start sm:gap-1 sm:py-3 sm:text-[11px] sm:leading-tight ${
                          active
                            ? "bg-ink text-paper"
                            : "bg-surface text-muted hover:bg-accent hover:text-ink"
                        } ${
                          index < ANSWER_OPTIONS.length - 1
                            ? "border-line border-b-2 sm:border-b-0 sm:border-r-2"
                            : ""
                        }`}
                      >
                        <span className="num text-[9px] opacity-70">
                          {option.value > 0 ? `+${option.value}` : option.value}
                        </span>
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => (clampedPage === 0 ? onBack() : goTo(clampedPage - 1))}
          className="btn-secondary"
        >
          <ArrowLeft className="h-4 w-4" />{" "}
          {clampedPage === 0 ? "К самооценке" : "Назад"}
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <span className="hidden text-[11px] text-muted sm:inline">
            {answeredCount < questions.length
              ? `Без ответа: ${questions.length - answeredCount} — примутся как нейтральные`
              : "Все вопросы заполнены"}
          </span>
          <span className="num border-2 border-line px-2 py-1 text-[10px] font-bold tabular-nums text-ink">
            {clampedPage + 1} / {totalPages}
          </span>
          {clampedPage < totalPages - 1 ? (
            <button
              type="button"
              onClick={() => goTo(clampedPage + 1)}
              className="btn-primary"
            >
              Дальше <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button type="button" onClick={onFinish} className="btn-primary">
              <Flag className="h-4 w-4" /> К концептам
            </button>
          )}
        </div>
      </div>

      <p className="border-2 border-line px-4 py-2.5 text-[11px] text-muted">
        Можно вернуться к прошлым вопросам и поменять ответ — расчёт обновится
        сам
      </p>
    </div>
  );
}

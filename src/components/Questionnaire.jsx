import React, { useEffect, useMemo, useRef } from 'react'
import { ArrowLeft, ArrowRight, Check, CircleHelp, Flag } from 'lucide-react'
import { ANSWER_OPTIONS, getQuestionsForLength } from '../data/questions.js'
import { AXIS_BY_ID, BLOCKS } from '../data/axes.js'

const PAGE_SIZE = 5

export default function Questionnaire({ testLength, answers, onAnswer, onBack, onFinish }) {
  const questions = useMemo(() => getQuestionsForLength(testLength), [testLength])
  const totalPages = Math.ceil(questions.length / PAGE_SIZE)
  const answeredCount = questions.filter((q) => typeof answers[q.id] === 'number').length

  // Текущая страница — первая с незаполненными ответами при входе, иначе последняя посещённая.
  const [page, setPage] = React.useState(() => {
    const firstUnanswered = questions.findIndex((q) => typeof answers[q.id] !== 'number')
    return firstUnanswered === -1 ? 0 : Math.floor(firstUnanswered / PAGE_SIZE)
  })
  const topRef = useRef(null)

  const clampedPage = Math.min(page, totalPages - 1)
  const pageQuestions = questions.slice(clampedPage * PAGE_SIZE, (clampedPage + 1) * PAGE_SIZE)

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [clampedPage])

  const goTo = (nextPage) => {
    setPage(Math.max(0, Math.min(totalPages - 1, nextPage)))
  }

  const firstAxis = AXIS_BY_ID[pageQuestions[0]?.axisId]
  const currentBlock = BLOCKS.find((b) => b.id === firstAxis?.block)

  return (
    <div className="space-y-6 animate-fadeUp" ref={topRef}>
      <div className="card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="label-kicker">Шаг 2 из 3 · {testLength === 'express' ? 'Экспресс: 40 вопросов' : 'Полный: 80 вопросов'}</div>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Отношение к утверждениям
            </h1>
          </div>
          <span className="chip">
            Отвечено {answeredCount} из {questions.length}
          </span>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          Отметьте, насколько вы согласны с каждым утверждением. Формулировки намеренно нейтральные:
          одни вопросы сдвигают шкалу вправо, другие — влево, чтобы проверить устойчивость ответов.
        </p>
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-ink transition-all duration-300"
            style={{ width: `${(answeredCount / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="mb-1 flex items-center justify-between text-xs text-muted">
        <span>
          Блок {currentBlock?.id}: <strong className="font-medium text-ink">{currentBlock?.title}</strong>
        </span>
        <span className="tabular-nums">
          Вопросы {clampedPage * PAGE_SIZE + 1}–{Math.min((clampedPage + 1) * PAGE_SIZE, questions.length)}
        </span>
      </div>

      <div className="space-y-3">
        {pageQuestions.map((q, i) => {
          const axis = AXIS_BY_ID[q.axisId]
          const selected = answers[q.id]
          return (
            <div key={q.id} className="card p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-canvas text-[11px] font-semibold tabular-nums text-muted">
                  {clampedPage * PAGE_SIZE + i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[11px] text-muted">
                    <span className="rounded-md bg-canvas px-2 py-0.5 font-medium text-ink/80">
                      Ось {axis.id} · {axis.name}
                    </span>
                    {typeof selected === 'number' && (
                      <span className="inline-flex items-center gap-1 text-poleA-deep">
                        <Check className="h-3 w-3" /> ответ сохранён
                      </span>
                    )}
                  </div>
                  <p className="text-[15px] font-medium leading-relaxed text-ink sm:text-base">
                    {q.text}
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-5">
                    {ANSWER_OPTIONS.map((option) => {
                      const active = selected === option.value
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => onAnswer(q.id, option.value)}
                          className={`rounded-xl border px-2.5 py-2.5 text-center text-xs font-medium transition sm:text-[11px] ${
                            active
                              ? 'border-ink bg-ink text-white shadow-sm'
                              : 'border-line bg-white text-muted hover:border-[#C9D3DC] hover:bg-canvas hover:text-ink'
                          }`}
                        >
                          {option.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => (clampedPage === 0 ? onBack() : goTo(clampedPage - 1))}
          className="btn-secondary"
        >
          <ArrowLeft className="h-4 w-4" /> {clampedPage === 0 ? 'К самооценке' : 'Назад'}
        </button>

        <div className="flex items-center gap-2">
          <span className="hidden text-xs text-muted sm:inline">
            {answeredCount < questions.length
              ? `Осталось ${questions.length - answeredCount} без ответа (примутся за нейтральные)`
              : 'Все вопросы заполнены'}
          </span>
          {clampedPage < totalPages - 1 ? (
            <button type="button" onClick={() => goTo(clampedPage + 1)} className="btn-primary">
              Дальше <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button type="button" onClick={onFinish} className="btn-primary">
              <Flag className="h-4 w-4" /> К концептам
            </button>
          )}
        </div>
      </div>

      <p className="flex items-center gap-2 text-xs text-muted">
        <CircleHelp className="h-3.5 w-3.5 text-poleA" />
        Можно вернуться к предыдущим вопросам и изменить ответ — расчёт обновится автоматически.
      </p>
    </div>
  )
}

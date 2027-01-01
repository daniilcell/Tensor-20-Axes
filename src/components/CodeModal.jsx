import React, { useState } from 'react'
import { X, KeyRound, Copy, Check, ArrowRight, AlertCircle } from 'lucide-react'
import { decodeProfile, encodeProfile } from '../engine/score.js'

export default function CodeModal({ open, onClose, axes, onLoadProfile }) {
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  if (!open) return null

  const code = encodeProfile(axes)
  const shareUrl = `${window.location.origin}${window.location.pathname}#profile=${code}`

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const area = document.createElement('textarea')
      area.value = text
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      area.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  const load = (e) => {
    e.preventDefault()
    const parsed = decodeProfile(input)
    if (!parsed) {
      setError('Не удалось распознать код. Ожидается строка из 40 символов или 20 чисел через дефис.')
      return
    }
    setError('')
    setInput('')
    onLoadProfile(parsed)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Код профиля"
    >
      <div className="card w-full max-w-lg p-6 animate-fadeUp" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-canvas text-ink">
              <KeyRound className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-ink">Код профиля</h2>
              <p className="text-xs text-muted">20 значений осей в короткой строке</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="btn-quiet p-1.5" aria-label="Закрыть">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 rounded-xl bg-canvas p-3.5">
          <div className="label-kicker">Ваш текущий код</div>
          <div className="mt-1.5 break-all font-mono text-xs text-ink">{code}</div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => copy(shareUrl)} className="btn-secondary text-xs">
              {copied ? <Check className="h-3.5 w-3.5 text-poleA" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Скопировано' : 'Скопировать ссылку'}
            </button>
            <button type="button" onClick={() => copy(code)} className="btn-secondary text-xs">
              <Copy className="h-3.5 w-3.5" /> Скопировать код
            </button>
          </div>
        </div>

        <form onSubmit={load} className="mt-5">
          <label htmlFor="profile-input" className="text-xs font-semibold text-ink">
            Открыть профиль по коду или ссылке
          </label>
          <input
            id="profile-input"
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value)
              if (error) setError('')
            }}
            placeholder="Вставьте код или ссылку с #profile=..."
            className="mt-2 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 font-mono text-xs text-ink outline-none transition focus:border-ink/40 focus:ring-2 focus:ring-ink/10"
          />
          {error && (
            <p className="mt-2 flex items-start gap-1.5 text-xs text-poleB-deep">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {error}
            </p>
          )}
          <button type="submit" className="btn-primary mt-3 w-full">
            Загрузить портрет <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  )
}

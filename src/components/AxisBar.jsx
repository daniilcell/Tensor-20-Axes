import React, { useState } from 'react'
import { Info, X } from 'lucide-react'
import { AXES, BLOCKS } from '../data/axes.js'

export function AxisBar({ axis, value, compact = false }) {
  const [open, setOpen] = useState(false)
  const v = Math.round(value)
  const left = 100 - v

  return (
    <div className="relative">
      <div className="flex items-baseline justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="group flex items-center gap-1.5 text-left focus:outline-none"
          aria-expanded={open}
        >
          <span className={`font-medium text-ink ${compact ? 'text-xs' : 'text-sm'}`}>
            <span className="mr-1.5 text-muted/70">{axis.id}.</span>
            {axis.name}
          </span>
          <Info className="h-3.5 w-3.5 text-muted/60 transition group-hover:text-poleA" />
        </button>
        <div className="flex shrink-0 items-center gap-2 text-[11px] font-semibold tabular-nums">
          <span className="text-poleA-deep">{left}%</span>
          <span className="text-muted/40">/</span>
          <span className="text-poleB-deep">{v}%</span>
        </div>
      </div>

      <div
        className={`mt-2 flex h-2.5 w-full overflow-hidden rounded-full bg-line ${
          compact ? 'h-2' : ''
        }`}
        role="img"
        aria-label={`${axis.name}: полюс А ${left}%, полюс Б ${v}%`}
      >
        <div
          className="h-full bg-poleA transition-all duration-300"
          style={{ width: `${left}%` }}
        />
        <div
          className="h-full bg-poleB transition-all duration-300"
          style={{ width: `${v}%` }}
        />
      </div>

      {!compact && (
        <div className="mt-1.5 flex items-start justify-between gap-2 text-[11px] leading-snug text-muted">
          <span className="max-w-[48%] text-poleA-deep/80">{axis.poleA.label}</span>
          <span className="max-w-[48%] text-right text-poleB-deep/80">{axis.poleB.label}</span>
        </div>
      )}

      {open && (
        <div className="mt-3 rounded-xl border border-line bg-canvas p-3 text-xs leading-relaxed text-muted animate-fadeUp">
          <div className="mb-2 flex items-start justify-between gap-2">
            <span className="font-medium text-ink">{axis.note}</span>
            <button type="button" onClick={() => setOpen(false)} className="text-muted hover:text-ink">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg bg-white p-2.5">
              <div className="font-semibold text-poleA-deep">0% · {axis.poleA.label}</div>
              <div className="mt-0.5">{axis.poleA.description}</div>
            </div>
            <div className="rounded-lg bg-white p-2.5">
              <div className="font-semibold text-poleB-deep">100% · {axis.poleB.label}</div>
              <div className="mt-0.5">{axis.poleB.description}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function AxisBlocks({ axes, compact = false }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {BLOCKS.map((block) => (
        <section key={block.id} className="card p-5">
          <div className="mb-4 flex items-baseline justify-between gap-2 border-b border-line pb-3">
            <div>
              <div className="label-kicker">Блок {block.id}</div>
              <h3 className="mt-0.5 text-base font-semibold text-ink">{block.title}</h3>
            </div>
            <span className="hidden text-xs text-muted sm:block">{block.subtitle}</span>
          </div>
          <div className="space-y-4">
            {AXES.filter((axis) => axis.block === block.id).map((axis) => (
              <AxisBar key={axis.id} axis={axis} value={axes[axis.id - 1]} compact={compact} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

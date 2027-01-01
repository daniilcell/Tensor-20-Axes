import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { AXES, BLOCKS } from "../data/axes.js";
import { toneAt } from "./tones.js";

export function AxisBar({ axis, value, compact = false }) {
  const [open, setOpen] = useState(false);
  const v = Math.round(value);
  const left = 100 - v;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="group flex items-start gap-1.5 text-left transition-colors"
          aria-expanded={open}
        >
          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border border-line text-ink transition-colors group-hover:bg-accent group-hover:text-ink">
            {open ? (
              <Minus className="h-2.5 w-2.5" strokeWidth={3} />
            ) : (
              <Plus className="h-2.5 w-2.5" strokeWidth={3} />
            )}
          </span>
          <span
            className={`font-semibold leading-tight text-ink ${compact ? "text-[10px]" : "text-[11px]"}`}
          >
            <span className="num mr-1 text-muted">
              {String(axis.id).padStart(2, "0")}
            </span>
            {axis.name}
          </span>
        </button>
        <div className="num flex shrink-0 items-center gap-1 text-[10px] font-bold tabular-nums">
          <span className="text-poleA-deep">{left}</span>
          <span className="text-muted/50">|</span>
          <span className="text-poleB-deep">{v}</span>
        </div>
      </div>

      <div
        className="mt-1.5 flex h-3 w-full border-2 border-line bg-surface/60"
        role="img"
        aria-label={`${axis.name}: полюс А ${left}%, полюс Б ${v}%`}
      >
        <div className="h-full bg-poleA transition-[width] duration-500 ease-out" style={{ width: `${left}%` }} />
        <div className="h-full bg-poleB transition-[width] duration-500 ease-out" style={{ width: `${v}%` }} />
      </div>

      {!compact && (
        <div className="mt-1 flex items-start justify-between gap-2 text-[9px] font-medium leading-tight text-muted">
          <span className="max-w-[47%] text-poleA-deep/90">
            {axis.poleA.label}
          </span>
          <span className="max-w-[47%] text-right text-poleB-deep/90">
            {axis.poleB.label}
          </span>
        </div>
      )}

      {open && (
        <div className="mt-2 border-2 border-line bg-paper p-3 animate-fadeUp">
          <div className="text-[11px] font-semibold text-ink">{axis.note}</div>
          <div className="mt-2 grid gap-0 border-2 border-line sm:grid-cols-2">
            <div className="border-line bg-poleA-tint p-2.5 sm:border-r-2">
              <div className="text-[9px] font-semibold text-poleA-deep">
                0% · {axis.poleA.label}
              </div>
              <div className="mt-1 text-[10px] leading-snug text-ink">
                {axis.poleA.description}
              </div>
            </div>
            <div className="border-line bg-poleB-tint p-2.5 [&:not(:first-child)]:border-t-2 sm:[&:not(:first-child)]:border-t-0">
              <div className="text-[9px] font-semibold text-poleB-deep">
                100% · {axis.poleB.label}
              </div>
              <div className="mt-1 text-[10px] leading-snug text-ink">
                {axis.poleB.description}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function AxisBlocks({ axes, compact = false }) {
  return (
    <div className="grid border-2 border-line lg:grid-cols-2">
      {BLOCKS.map((block) => (
        <section
          key={block.id}
          className="border-line p-4 sm:p-5 [&:not(:last-child)]:border-b-2 lg:[&:nth-child(odd)]:border-r-2 lg:[&:not(:last-child)]:border-b-2"
        >
          <div className="mb-3 flex items-baseline justify-between gap-2 border-b-2 border-line pb-2">
            <div className="flex items-baseline gap-2">
              <span
                className={`num px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${toneAt(block.id - 1)}`}
              >
                {String(block.id).padStart(2, "0")}
              </span>
              <h3 className="text-[13px] font-semibold text-ink">
                {block.title}
              </h3>
            </div>
            <span className="hidden max-w-[45%] text-right text-[9px] leading-tight text-muted sm:block">
              {block.subtitle}
            </span>
          </div>
          <div className="stagger space-y-3.5">
            {AXES.filter((axis) => axis.block === block.id).map((axis) => (
              <AxisBar
                key={axis.id}
                axis={axis}
                value={axes[axis.id - 1]}
                compact={compact}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

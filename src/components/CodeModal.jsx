import React, { useState } from "react";
import {
  X,
  KeyRound,
  Copy,
  Check,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { decodeProfile, encodeProfile } from "../engine/score.js";

export default function CodeModal({ open, onClose, axes, onLoadProfile }) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(null);

  if (!open) return null;

  const code = encodeProfile(axes);
  const shareUrl = `${window.location.origin}${window.location.pathname}#profile=${code}`;

  const copy = async (text, kind) => {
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
    window.setTimeout(() => setCopied(null), 2200);
  };

  const load = (event) => {
    event.preventDefault();
    const parsed = decodeProfile(input);
    if (!parsed) {
      setError(
        "Не удалось распознать код. Ожидается строка из 40 символов или 20 чисел через дефис.",
      );
      return;
    }
    setError("");
    setInput("");
    onLoadProfile(parsed);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1814]/70 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Код профиля"
    >
      <div
        className="w-full max-w-lg border-2 border-line bg-surface/85 backdrop-blur-2xl animate-fadeUp"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-line px-4 py-3">
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-ink" strokeWidth={2} />
            <div>
              <h2 className="text-[13px] font-semibold text-ink">
                Код профиля
              </h2>
              <p className="text-[10px] text-muted">20 осей в строке</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center border-2 border-line text-ink transition-colors hover:bg-ink hover:text-paper"
            aria-label="Закрыть"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="border-b-2 border-line p-4">
          <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
            Ваш текущий код
          </div>
          <div className="mt-1.5 break-all border-2 border-line bg-paper p-2.5 font-mono text-[10px] leading-relaxed text-ink">
            {code}
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => copy(shareUrl, "url")}
              className="btn-secondary flex-1"
            >
              {copied === "url" ? (
                <Check className="h-3.5 w-3.5 text-poleA-deep" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied === "url" ? "Скопировано" : "Ссылка"}
            </button>
            <button
              type="button"
              onClick={() => copy(code, "code")}
              className="btn-secondary flex-1"
            >
              {copied === "code" ? (
                <Check className="h-3.5 w-3.5 text-poleA-deep" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied === "code" ? "Скопировано" : "Код"}
            </button>
          </div>
        </div>

        <form onSubmit={load} className="p-4">
          <label
            htmlFor="profile-input"
            className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted"
          >
            Открыть профиль по коду или ссылке
          </label>
          <input
            id="profile-input"
            type="text"
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              if (error) setError("");
            }}
            placeholder="код или ссылка #profile=..."
            className="field mt-1.5"
          />
          {error && (
            <p className="mt-2 flex items-start gap-1.5 border-2 border-line bg-poleB-tint p-2 text-[10px] leading-relaxed text-ink">
              <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" /> {error}
            </p>
          )}
          <button type="submit" className="btn-primary mt-3 w-full">
            Загрузить портрет <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}

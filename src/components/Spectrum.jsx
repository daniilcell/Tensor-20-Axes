import React from "react";

/**
 * Цветная графическая полоса: две данные краски + фиолетовый акцент.
 * Используется как цветная шапка экранов.
 */
export default function Spectrum({ className = "" }) {
  return (
    <div
      className={`flex h-2.5 w-full border-b-2 border-line ${className}`}
      aria-hidden="true"
    >
      <div className="h-full bg-poleA" style={{ width: "34%" }} />
      <div className="h-full bg-poleB" style={{ width: "28%" }} />
      <div className="h-full bg-violet" style={{ width: "22%" }} />
      <div className="h-full bg-ink" style={{ width: "16%" }} />
    </div>
  );
}

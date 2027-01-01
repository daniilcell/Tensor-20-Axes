import React, { useEffect, useRef } from "react";

const INTERACTIVE =
  'a, button, input, select, textarea, label, summary, [role="button"], [role="slider"], [data-cursor="hover"]';

/**
 * Курсор-«негатив»: круг с mix-blend-mode: difference, который
 * раздувается над интерактивными элементами и инвертирует фон под собой.
 * Работает только на устройствах с точным указателем.
 */
export default function NegativeCursor() {
  const ref = useRef(null);

  useEffect(() => {
    const ring = ref.current;
    if (!ring) return undefined;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let x = targetX;
    let y = targetY;
    let active = false;
    let visible = false;

    const setActive = (next) => {
      if (next === active) return;
      active = next;
      ring.dataset.active = String(next);
      document.documentElement.classList.toggle("cursor-negative", next);
    };

    const onMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        visible = true;
        ring.style.opacity = "1";
      }
      const element = event.target instanceof Element ? event.target : null;
      setActive(Boolean(element && element.closest(INTERACTIVE)));
    };

    const onLeave = () => {
      visible = false;
      ring.style.opacity = "0";
      setActive(false);
    };

    const onDown = () => ring.setAttribute("data-pressed", "true");
    const onUp = () => ring.removeAttribute("data-pressed");

    const loop = () => {
      const ease = reduce ? 1 : 0.2;
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      ring.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      frame = window.requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeave);
    frame = window.requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      window.cancelAnimationFrame(frame);
      document.documentElement.classList.remove("cursor-negative");
    };
  }, []);

  return <span ref={ref} className="cursor-ring" aria-hidden="true" />;
}

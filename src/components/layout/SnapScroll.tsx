"use client";

import { useEffect } from "react";

/** Duração da transição entre seções (ms). Aumente para deixar mais lenta. */
const DURATION = 1000;
/** Intervalo sem eventos de wheel que marca o fim de um gesto (inércia de touchpad). */
const GESTURE_GAP = 180;

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Scroll em seções no desktop: cada gesto de scroll leva à seção seguinte/anterior
 * com uma animação suave de duração fixa. Seções mais altas que a tela rolam
 * normalmente por dentro antes de avançar. Em telas de toque, quem cuida é o
 * scroll-snap nativo do CSS (ver globals.css).
 */
export function SnapScroll() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animating = false;
    let gestureConsumed = false;
    let innerGesture = false; // o gesto atual está rolando uma área interna
    let lastWheel = 0;
    let frame = 0;

    const sections = () => Array.from(document.querySelectorAll<HTMLElement>(".snap-section"));
    const topOf = (el: HTMLElement) => Math.round(el.getBoundingClientRect().top + window.scrollY);

    const animateTo = (target: number) => {
      cancelAnimationFrame(frame);
      const start = window.scrollY;
      const distance = target - start;
      if (Math.abs(distance) < 1) return;

      if (reducedMotion.matches) {
        window.scrollTo({ top: target, behavior: "instant" });
        return;
      }

      animating = true;
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - t0) / DURATION, 1);
        window.scrollTo({ top: start + distance * easeInOutCubic(p), behavior: "instant" });
        if (p < 1) frame = requestAnimationFrame(step);
        else animating = false;
      };
      frame = requestAnimationFrame(step);
    };

    /** Decide o destino de um passo; null = deixar o scroll nativo agir. */
    const resolveTarget = (direction: 1 | -1): number | null => {
      const list = sections();
      if (list.length === 0) return null;

      const y = window.scrollY;
      const vh = window.innerHeight;
      let index = list.findLastIndex((el) => topOf(el) <= y + 2);
      if (index === -1) index = 0;

      const current = list[index];
      const top = topOf(current);
      const bottom = top + current.offsetHeight;
      const tall = current.offsetHeight > vh + 2;

      if (direction === 1) {
        if (y < top - 2) return top; // acima do início (ex.: topo da página)
        if (tall && y + vh < bottom - 2) return null; // ainda há conteúdo nesta seção
        const next = list[index + 1];
        return next ? topOf(next) : null; // após a última: rodapé com scroll nativo
      }

      if (y > top + 2) return tall ? null : top; // meio da seção: volta ao início dela
      const prev = list[index - 1];
      if (!prev) return null;
      // seção anterior alta: volta para o fim dela, não para o início
      return prev.offsetHeight > vh + 2 ? topOf(prev) + prev.offsetHeight - vh : topOf(prev);
    };

    const step = (direction: 1 | -1) => {
      const target = resolveTarget(direction);
      if (target === null) return false;
      animateTo(target);
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // zoom com pinça/ctrl+scroll
      if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // scroll horizontal (carrossel)
      const now = performance.now();
      if (now - lastWheel > GESTURE_GAP) {
        gestureConsumed = false;
        innerGesture = false;
      }
      lastWheel = now;

      if (animating || gestureConsumed) {
        e.preventDefault();
        return;
      }
      // área com scroll interno (ex.: Diário de bordo): rola por dentro enquanto houver
      // conteúdo; ao chegar na borda, só um NOVO gesto troca de seção
      const area = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-scroll-area]");
      if (area && area.scrollHeight > area.clientHeight + 1 && getComputedStyle(area).overflowY !== "visible") {
        const canScroll =
          e.deltaY > 0
            ? area.scrollTop + area.clientHeight < area.scrollHeight - 1
            : area.scrollTop > 0;
        if (canScroll) {
          innerGesture = true;
          return; // scroll nativo da área
        }
        if (innerGesture) {
          e.preventDefault(); // fim da área no mesmo gesto: não vaza para a próxima seção
          return;
        }
      }

      if (Math.abs(e.deltaY) < 4) return; // ruído do touchpad

      if (step(e.deltaY > 0 ? 1 : -1)) {
        e.preventDefault();
        gestureConsumed = true;
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return; // já tratada por um componente (ex.: índice do diário)
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      const down = ["ArrowDown", "PageDown"].includes(e.key) || (e.key === " " && !e.shiftKey);
      const up = ["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey);
      if (!down && !up) return;
      if (animating) {
        e.preventDefault();
        return;
      }
      if (step(down ? 1 : -1)) e.preventDefault();
    };

    // links internos (#secao) com a mesma animação
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href")!;
      const el = hash === "#" ? document.body : document.querySelector<HTMLElement>(hash);
      if (!el) return;
      e.preventDefault();
      animateTo(hash === "#" ? 0 : topOf(el));
      history.replaceState(null, "", hash === "#" ? location.pathname : hash);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}

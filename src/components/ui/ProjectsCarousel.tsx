"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/types";

const pad = (n: number) => String(n).padStart(2, "0");
/** duração do deslize entre projetos (ms) */
const SLIDE_DURATION = 700;
/** pausa sem eventos de wheel que encerra um gesto (inércia do touchpad) */
const GESTURE_GAP = 180;
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const linkClass =
  "border-b border-accent-soft pb-0.5 text-foreground transition-colors hover:border-sunset hover:text-sunset";

/**
 * Carrossel horizontal com scroll snap: um projeto em foco por vez; o próximo
 * (e o anterior) aparecem esmaecidos na borda para indicar que há mais.
 */
export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  /** índice de destino (pode estar à frente do `active` durante a animação) */
  const indexRef = useRef(0);
  const anim = useRef({ frame: 0, running: false });
  /** desktop (mouse/touchpad): as trocas são animadas por nós, sem snap nativo */
  const fineRef = useRef(false);

  // o card mais visível no trilho é o que está em foco
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio >= 0.6) {
            const i = Number((entry.target as HTMLElement).dataset.index);
            setActive(i);
            if (!anim.current.running) indexRef.current = i;
          }
        }
      },
      { root: track, threshold: 0.6 },
    );
    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [projects.length]);

  /** desliza o trilho até `target` com curva suave e duração fixa */
  const animateTo = (target: number) => {
    const track = trackRef.current;
    if (!track) return;
    cancelAnimationFrame(anim.current.frame);
    const max = track.scrollWidth - track.clientWidth;
    const end = Math.max(0, Math.min(target, max));
    const start = track.scrollLeft;
    const distance = end - start;
    const restoreSnap = () => {
      anim.current.running = false;
      if (!fineRef.current) track.style.scrollSnapType = "";
    };
    if (Math.abs(distance) < 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      track.scrollLeft = end;
      restoreSnap();
      return;
    }
    track.style.scrollSnapType = "none";
    anim.current.running = true;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - t0) / SLIDE_DURATION, 1);
      track.scrollLeft = start + distance * easeInOutCubic(p);
      if (p < 1) anim.current.frame = requestAnimationFrame(step);
      else restoreSnap();
    };
    anim.current.frame = requestAnimationFrame(step);
  };

  const goTo = (index: number) => {
    const i = Math.max(0, Math.min(index, projects.length - 1));
    const item = itemRefs.current[i];
    if (!item) return;
    indexRef.current = i;
    animateTo(item.offsetLeft);
  };

  // sempre a versão mais recente de goTo para os listeners nativos
  const goToRef = useRef(goTo);
  useEffect(() => {
    goToRef.current = goTo;
  });

  // desktop: sem snap nativo; gesto lateral (touchpad / Shift+rodinha) = um projeto por vez
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    fineRef.current = window.matchMedia("(pointer: fine)").matches;
    if (!fineRef.current) return;
    track.style.scrollSnapType = "none";

    let lastWheel = 0;
    let consumed = false;
    const onWheel = (e: WheelEvent) => {
      const horizontal = e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!horizontal) return; // vertical: troca de seção (SnapScroll)
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheel > GESTURE_GAP) consumed = false;
      lastWheel = now;
      if (anim.current.running || consumed) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 4) return;
      consumed = true;
      goToRef.current(indexRef.current + (delta > 0 ? 1 : -1));
    };
    track.addEventListener("wheel", onWheel, { passive: false });
    return () => track.removeEventListener("wheel", onWheel);
  }, []);

  // ---- arrastar com o mouse (toque já é nativo) ----
  const drag = useRef({ down: false, moved: false, startX: 0, startScroll: 0, startIndex: 0, pointerId: 0 });
  const [dragging, setDragging] = useState(false);
  const DRAG_THRESHOLD = 6; // px antes de considerar arraste (preserva cliques)
  const SWIPE_DISTANCE = 60; // px de arraste para trocar de projeto

  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !trackRef.current) return;
    cancelAnimationFrame(anim.current.frame);
    anim.current.running = false;
    drag.current = {
      down: true,
      moved: false,
      startX: e.clientX,
      startScroll: trackRef.current.scrollLeft,
      startIndex: active, // fixado no início: o foco muda durante o arraste
      pointerId: e.pointerId,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    const track = trackRef.current;
    if (!d.down || !track) return;
    const dx = e.clientX - d.startX;
    if (!d.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      d.moved = true;
      setDragging(true);
      track.style.scrollSnapType = "none"; // segue o mouse livremente
      track.setPointerCapture(d.pointerId);
    }
    track.scrollLeft = d.startScroll - dx;
  };

  const endDrag = (e: React.PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    if (!d.down) return;
    d.down = false;
    if (!d.moved) return;
    setDragging(false);
    trackRef.current?.releasePointerCapture(d.pointerId);
    const dx = e.clientX - d.startX;
    const track = trackRef.current;
    if (!track) return;

    // card mais próximo de onde o arraste parou
    let nearest = d.startIndex;
    let best = Infinity;
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const dist = Math.abs(el.offsetLeft - track.scrollLeft);
      if (dist < best) {
        best = dist;
        nearest = i;
      }
    });

    // arraste curto (mas intencional) ainda avança/volta um card a partir do inicial
    if (nearest === d.startIndex && Math.abs(dx) >= SWIPE_DISTANCE) {
      nearest = d.startIndex + (dx < 0 ? 1 : -1);
    }
    goTo(nearest);
  };

  // depois de um arraste, o clique que o navegador dispara não deve abrir links
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(Math.min(active + 1, projects.length - 1));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(Math.max(active - 1, 0));
    }
  };

  const multiple = projects.length > 1;

  return (
    <div aria-roledescription="carrossel" aria-label="Projetos" className="md:flex md:h-full md:flex-col">
      <ul
        ref={trackRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className={`relative flex snap-x snap-mandatory gap-6 overflow-x-auto md:min-h-0 md:flex-1 overscroll-x-contain px-px py-2 [scrollbar-width:none] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-scrollbar]:hidden ${
          multiple ? (dragging ? "cursor-grabbing select-none" : "cursor-grab") : ""
        }`}
      >
        {projects.map((project, i) => {
          const isActive = i === active;
          return (
            <li
              key={project.title}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              data-index={i}
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${projects.length}`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => !isActive && goTo(i)}
              className={`chart-corners shrink-0 snap-start snap-always border bg-surface/50 transition-[opacity,border-color,filter] duration-700 ease-out md:h-full ${
                multiple ? "w-[88%] md:w-[82%]" : "w-full"
              } ${
                isActive
                  ? "border-accent-soft opacity-100"
                  : "border-border opacity-30 saturate-50 hover:opacity-50"
              }`}
            >
              <div
                data-scroll-area
                className="grid gap-6 p-6 sm:p-8 md:h-full md:grid-cols-[1.5fr_1fr] md:content-start md:gap-8 md:overflow-y-auto md:overscroll-contain md:[scrollbar-color:var(--accent-soft)_transparent] md:[scrollbar-width:thin]"
              >
              <div className="flex flex-col">
                <span className="label-mono text-accent">
                  Nº {pad(i + 1)}
                  {project.featured && (
                    <span className="ml-3 border border-sunset-soft bg-sunset/10 px-2 py-0.5 text-sunset">Destaque</span>
                  )}
                </span>
                <h3 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{project.title}</h3>
                {project.context && <p className="label-mono mt-2 text-muted">{project.context}</p>}
                <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="mt-3 list-[square] space-y-1 pl-5 text-[0.95rem] leading-relaxed text-muted marker:text-accent">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                {project.links && project.links.length > 0 && (
                  <div className="label-mono mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={isActive ? 0 : -1}
                        draggable={false}
                        className={linkClass}
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* manifesto de bordo: ficha + stack */}
              <div className="flex flex-col border-t border-border pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <p className="label-mono text-accent">Manifesto de bordo</p>

                {(project.year || project.status || project.platform) && (
                  <dl className="mt-3 space-y-2 text-sm">
                    {project.year && <ManifestRow label="Ano">{project.year}</ManifestRow>}
                    {project.status && (
                      <ManifestRow label="Status">
                        <span className="inline-flex items-center gap-2">
                          <StatusDot status={project.status} />
                          {project.status}
                        </span>
                      </ManifestRow>
                    )}
                    {project.platform && <ManifestRow label="Plataforma">{project.platform}</ManifestRow>}
                  </dl>
                )}

                <span className="scale-rule my-5 block" />

                <p className="label-mono text-muted">
                  Carga · <span className="text-foreground">{pad(project.stack.length)}</span> tecnologias
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-x-5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="flex items-center gap-2.5 border-b border-dashed border-border py-1.5 font-mono text-[0.8rem] font-medium text-foreground"
                    >
                      <span className="size-1.5 shrink-0 rotate-45 border border-accent" />
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
              </div>
            </li>
          );
        })}
      </ul>

      {multiple && (
        <div className="mt-4 flex shrink-0 items-center justify-between">
          <p className="label-mono text-muted" aria-live="polite">
            <span className="text-accent">{pad(active + 1)}</span> / {pad(projects.length)}
          </p>
          <p className="label-mono text-muted" aria-hidden="true">
            ← Arraste para o lado →
          </p>
        </div>
      )}
    </div>
  );
}

function ManifestRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-3">
      <dt className="label-mono shrink-0 text-muted">{label}</dt>
      <span aria-hidden="true" className="flex-1 border-b border-dotted border-border" />
      <dd className="text-right font-medium text-foreground">{children}</dd>
    </div>
  );
}

function StatusDot({ status }: { status: NonNullable<Project["status"]> }) {
  if (status === "Em produção") {
    return (
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-sunset opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-sunset" />
      </span>
    );
  }
  if (status === "Em evolução") return <span className="size-2 rounded-full border border-accent bg-accent/40" />;
  return <span className="size-2 rounded-full border border-muted" />;
}

"use client";

import { useRef, useState } from "react";
import { Tag } from "@/components/ui/Tag";
import type { Experience } from "@/types";

export type LogEntry = Experience & { period: string };

const pad = (n: number) => String(n).padStart(2, "0");
const linkClass =
  "border-b border-accent-soft pb-0.5 text-foreground transition-colors hover:border-sunset hover:text-sunset";

/**
 * Diário de bordo em formato "índice + página": a lista de entradas à esquerda
 * e os detalhes da selecionada à direita. Cabe sempre em uma tela, sem scroll
 * interno. As páginas ocupam a mesma célula do grid (altura da maior), então
 * a seção não muda de tamanho ao trocar de entrada.
 */
export function ExperienceLog({ entries }: { entries: LogEntry[] }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const number = (i: number) => pad(entries.length - i);

  const select = (i: number) => {
    const next = (i + entries.length) % entries.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in keys) {
      e.preventDefault(); // o SnapScroll ignora teclas já tratadas
      select(active + keys[e.key]);
    } else if (e.key === "Home") {
      e.preventDefault();
      select(0);
    } else if (e.key === "End") {
      e.preventDefault();
      select(entries.length - 1);
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-[16rem_1fr] md:gap-12">
      {/* índice */}
      <div
        role="tablist"
        aria-label="Entradas do diário"
        aria-orientation="vertical"
        onKeyDown={onKeyDown}
        className="flex gap-2 overflow-x-auto border-b border-border [scrollbar-width:none] md:flex-col md:gap-0 md:self-start md:overflow-visible md:border-b-0 md:border-l"
      >
        {entries.map((exp, i) => {
          const isActive = i === active;
          return (
            <button
              key={`${exp.company}-${exp.start}`}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`log-tab-${i}`}
              aria-selected={isActive}
              aria-controls={`log-page-${i}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group relative shrink-0 border-b-2 px-1 pb-3 text-left transition-colors md:border-b-0 md:py-4 md:pl-7 md:pr-0 ${
                isActive ? "border-sunset" : "border-transparent"
              }`}
            >
              <span
                aria-hidden="true"
                className={`log-marker absolute -left-[5px] top-[1.35rem] hidden transition-colors md:block ${
                  isActive ? "border-sunset! bg-sunset!" : ""
                }`}
              />
              <span className={`label-mono block ${isActive ? "text-sunset" : "text-muted"}`}>
                Entrada {number(i)}
              </span>
              <span
                className={`mt-1 block font-display text-xl font-semibold leading-tight transition-colors ${
                  isActive ? "text-foreground" : "text-muted group-hover:text-foreground"
                }`}
              >
                {exp.role}
              </span>
              <span className="mt-1 hidden text-sm text-muted md:block">{exp.company}</span>
              <span className="label-mono mt-1 hidden text-muted md:block">{exp.period}</span>
            </button>
          );
        })}
      </div>

      {/* páginas empilhadas na mesma célula */}
      <div className="grid">
        {entries.map((exp, i) => {
          const isActive = i === active;
          return (
            <article
              key={`${exp.company}-${exp.start}`}
              id={`log-page-${i}`}
              role="tabpanel"
              aria-labelledby={`log-tab-${i}`}
              inert={!isActive}
              className={`[grid-area:1/1] ${isActive ? "log-page-enter" : "invisible opacity-0"}`}
            >
              <p className="label-mono text-muted">
                <span className="text-sunset">Entrada {number(i)}</span> · {exp.period}
                {exp.location && <> · {exp.location}</>}
              </p>
              <h3 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">{exp.role}</h3>
              <p className="mt-1 text-lg font-medium text-accent">
                {exp.companyUrl ? (
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="border-b border-accent-soft transition-colors hover:border-sunset hover:text-foreground"
                  >
                    {exp.company} ↗
                  </a>
                ) : (
                  exp.company
                )}
              </p>
              <p className="mt-4 leading-relaxed text-muted">{exp.description}</p>
              <ul className="mt-3 list-[square] space-y-1.5 pl-5 leading-relaxed text-muted marker:text-accent">
                {exp.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              {exp.links && exp.links.length > 0 && (
                <ul className="label-mono mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {exp.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
                        {link.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              <ul className="mt-6 flex flex-wrap gap-2">
                {exp.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}

import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";
import { coreStack, workStyle } from "@/data/skills";

export function About() {
  return (
    <Section id="sobre" number="I." title="Sobre">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {profile.about.map((paragraph, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-sunset"
                  : undefined
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* resumo rápido para quem bate o olho procurando palavras-chave */}
        <aside className="space-y-8 lg:border-l lg:border-border lg:pl-10">
          <div>
            <p className="label-mono text-accent">Stack principal</p>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-2.5">
              {coreStack.map((tech) => (
                <li key={tech} className="flex items-center gap-2 font-mono text-sm font-medium text-foreground">
                  <span aria-hidden="true" className="size-1.5 rotate-45 bg-accent" />
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-l-2 border-accent pl-4">
            <p className="label-mono text-accent">Forma de trabalho</p>
            <p className="mt-2 leading-relaxed text-muted">{workStyle}</p>
          </div>
        </aside>
      </div>
    </Section>
  );
}

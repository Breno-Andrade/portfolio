import { ExperienceLog } from "@/components/ui/ExperienceLog";
import { Section } from "@/components/ui/Section";
import { experiences } from "@/data/experience";
import { formatPeriod } from "@/lib/format";

export function Experience() {
  // período formatado no servidor (evita diferença de locale entre servidor e navegador)
  const entries = experiences.map((exp) => ({ ...exp, period: formatPeriod(exp.start, exp.end) }));

  return (
    <Section id="experiencia" number="II." title="Diário de bordo" kicker="Experiência">
      <ExperienceLog entries={entries} />
    </Section>
  );
}

import { Section } from "@/components/ui/Section";
import { ProjectsCarousel } from "@/components/ui/ProjectsCarousel";
import { projects } from "@/data/projects";

export function Projects() {
  const sorted = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

  return (
    <Section id="projetos" number="III." title="Expedições" kicker="Projetos" scrollable>
      <ProjectsCarousel projects={sorted} />
    </Section>
  );
}

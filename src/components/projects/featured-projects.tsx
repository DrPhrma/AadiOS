import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  const [flagship, ...rest] = projects;

  return (
    <Section
      id="work"
      kicker="03 / Work"
      title="Featured projects."
    >
      {flagship ? (
        <Reveal>
          <ProjectCard project={flagship} featured />
        </Reveal>
      ) : null}
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {rest.map((project, i) => {
          const isLastOdd = i === rest.length - 1 && rest.length % 2 === 1;
          return (
            <Reveal
              key={project.slug}
              delay={i * 70}
              className={isLastOdd ? "md:col-span-2" : undefined}
            >
              <ProjectCard project={project} wide={isLastOdd} />
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

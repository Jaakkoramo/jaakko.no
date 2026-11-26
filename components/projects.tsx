import { profile } from "@/content/profile";
import { ExampleBadge, ExternalLink, Section } from "./ui";

export function Projects() {
  return (
    <Section id="work" index="01" title="Selected work">
      <ul className="divide-y divide-line border-y border-line">
        {profile.projects.map((project) => (
          <li key={project.title}>
            <article className="grid gap-3 py-8 sm:grid-cols-[5rem_1fr_auto] sm:gap-8 sm:py-10">
              <p className="font-mono text-sm text-muted sm:pt-2">{project.year}</p>
              <div>
                <h3 className="font-serif text-3xl tracking-tight sm:text-4xl">
                  {project.title}
                  {project.example && <ExampleBadge />}
                </h3>
                <p className="mt-3 max-w-xl leading-relaxed text-muted">
                  {project.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-surface px-2.5 py-1 font-mono text-xs text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              {(project.href || project.repo) && (
                <div className="flex gap-5 text-sm sm:flex-col sm:items-end sm:gap-2 sm:pt-2">
                  {project.href && <ExternalLink href={project.href}>Visit</ExternalLink>}
                  {project.repo && <ExternalLink href={project.repo}>Code</ExternalLink>}
                </div>
              )}
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}

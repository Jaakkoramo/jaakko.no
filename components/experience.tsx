import { profile } from "@/content/profile";
import { ExampleBadge, Section } from "./ui";

export function Experience() {
  return (
    <Section id="experience" index="03" title="Experience">
      <ol className="divide-y divide-line border-y border-line">
        {profile.experience.map((job) => (
          <li
            key={`${job.period}-${job.role}`}
            className="grid gap-2 py-8 sm:grid-cols-[10rem_1fr] sm:gap-8"
          >
            <p className="font-mono text-sm text-muted sm:pt-1">{job.period}</p>
            <div>
              <h3 className="text-xl font-medium">
                {job.role} <span className="text-muted">· {job.org}</span>
                {job.example && <ExampleBadge />}
              </h3>
              <p className="mt-2 max-w-xl leading-relaxed text-muted">{job.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

import { profile } from "@/content/profile";
import { Section } from "./ui";

export function About() {
  return (
    <Section id="about" index="02" title="About">
      <div className="grid gap-12 md:grid-cols-[1.5fr_1fr] md:gap-16">
        <div className="space-y-5 text-lg leading-relaxed">
          {profile.about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
        <dl className="space-y-8">
          {profile.skills.map((skill) => (
            <div key={skill.group}>
              <dt className="font-mono text-xs uppercase tracking-widest text-muted">
                {skill.group}
              </dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-line px-3 py-1 text-sm"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

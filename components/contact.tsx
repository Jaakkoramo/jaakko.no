import { profile } from "@/content/profile";
import { ArrowUpRight, ExternalLink, Section } from "./ui";

export function Contact() {
  const { email, links } = profile.contact;

  return (
    <Section id="contact" index="04" title="Contact">
      <p className="max-w-xl text-lg leading-relaxed text-muted">
        Have a project in mind, or just want to say hi? My inbox is open.
      </p>
      <a
        href={`mailto:${email}`}
        className="group mt-8 inline-flex items-center gap-3 font-serif text-4xl tracking-tight break-all decoration-accent decoration-2 underline-offset-8 hover:underline sm:text-6xl"
      >
        {email}
        <ArrowUpRight className="size-7 shrink-0 text-accent transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-10" />
      </a>
      <ul className="mt-10 flex flex-wrap gap-6 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <ExternalLink href={link.href}>{link.label}</ExternalLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}

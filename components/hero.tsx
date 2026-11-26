import { profile } from "@/content/profile";
import { container } from "./ui";

export function Hero() {
  return (
    <section id="top" className={`${container} pt-16 pb-20 sm:pt-28 sm:pb-28`}>
      {profile.availability && (
        <p className="inline-flex items-center gap-2.5 rounded-full border border-line px-3 py-1 text-sm text-muted">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {profile.availability}
        </p>
      )}

      <h1 className="mt-8 max-w-4xl font-serif text-5xl leading-[1.02] tracking-tight text-balance sm:text-7xl md:text-8xl">
        {profile.headline.lead}{" "}
        <em className="text-accent">{profile.headline.emphasis}</em>
      </h1>

      <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
        {profile.intro}
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href="#work"
          className="rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
        >
          See my work
        </a>
        <a
          href="#contact"
          className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-fg"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";

export const container = "mx-auto w-full max-w-5xl px-4 sm:px-6";

export function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${container} py-20 sm:py-28`}
    >
      <div className="mb-10 flex items-baseline gap-4 sm:mb-14">
        <span className="font-mono text-sm text-accent">{index}</span>
        <h2
          id={`${id}-title`}
          className="font-serif text-4xl tracking-tight sm:text-5xl"
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

export function ExampleBadge() {
  return (
    <span className="ml-3 inline-block translate-y-[-0.35em] rounded-full border border-dashed border-muted/60 px-2 py-0.5 align-middle font-sans text-[0.7rem] font-medium uppercase tracking-wider text-muted">
      Example
    </span>
  );
}

export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`size-3.5 ${className}`}
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

export function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group/link inline-flex items-center gap-1 font-medium text-fg underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
    >
      {children}
      <ArrowUpRight className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
    </a>
  );
}

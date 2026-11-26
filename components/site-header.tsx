import { profile } from "@/content/profile";
import { container } from "./ui";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience", wide: true },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <div className={`${container} flex h-16 items-center justify-between gap-4`}>
        <a
          href="#top"
          className="font-serif text-2xl leading-none tracking-tight"
          aria-label={`${profile.name}, back to top`}
        >
          <span className="sm:hidden">{profile.initials}</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-1 text-sm">
            {links.map((link) => (
              <li key={link.href} className={link.wide ? "hidden sm:block" : undefined}>
                <a
                  href={link.href}
                  className="rounded-full px-3 py-1.5 text-muted transition-colors hover:bg-surface hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

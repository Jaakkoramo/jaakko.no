import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { SiteHeader } from "@/components/site-header";
import { container } from "@/components/ui";
import { profile } from "@/content/profile";

// The whole page is prerendered at build time; the build fails if a later
// change would make it render per request.
export const ensureStatic = "navigation";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-fg px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div
          className={`${container} flex flex-col gap-2 py-8 text-sm text-muted sm:flex-row sm:justify-between`}
        >
          <p>© {profile.name}</p>
          <p>Built with Next.js and React.</p>
        </div>
      </footer>
    </>
  );
}

import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Learn about Moqaddas Akmal — B.Tech Computer Science and Engineering graduate (2026) from Galgotias University.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="pt-14 sm:pt-16">
        <Container>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-500">
            Profile &amp; Philosophy
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
            About Moqaddas Akmal
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
            Computer Science and Engineering graduate (2026) from Galgotias University with strong fundamentals in C programming, Python, programming logic, and computational thinking.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/projects" variant="primary" size="sm">
              Explore Projects
            </Button>
            <Button href="/contact" variant="secondary" size="sm">
              Get in Touch
            </Button>
          </div>
        </Container>
      </section>

      <AboutSection showFullPageLink={false} />
      <EducationSection />
    </>
  );
}

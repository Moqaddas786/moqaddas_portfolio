import type { Metadata } from "next";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Experience",
  description:
    "Academic background and entry-level engineering readiness for Moqaddas Akmal.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <section className="pt-14 sm:pt-16">
        <Container>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-500">
            Timeline
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Experience &amp; Education
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
            Academic preparation, programming practice, and B.Tech Computer Science &amp; Engineering degree at Galgotias University.
          </p>
        </Container>
      </section>

      <ExperienceSection showFullPageLink={false} />
      <EducationSection />
    </>
  );
}

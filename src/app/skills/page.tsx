import type { Metadata } from "next";
import { skillDomains } from "@/data/skills";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Skills",
  description:
    "Technical skills of Moqaddas Akmal: C Programming, Python, Programming Fundamentals, Computational Thinking, and emerging AI interests.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <>
      <section className="pt-14 sm:pt-16">
        <Container>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-500">
            Capabilities
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Technical Skills &amp; Interests
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
            Core foundations in C, Python, and programming logic alongside active areas of interest in Software Development, Machine Learning, Generative AI, Cybersecurity, and Cloud Computing.
          </p>
        </Container>
      </section>

      <SkillsSection showFullPageLink={false} />

      <section className="pb-16 sm:pb-20">
        <Container>
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">
              Domain Focus Areas
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {skillDomains.map((domain) => (
                <div key={domain.id} className="space-y-2">
                  <h3 className="text-sm font-semibold text-violet-600 dark:text-cyan-300">
                    {domain.name}
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[var(--text-secondary)] sm:text-sm">
                    {domain.focusAreas.map((focus) => (
                      <li key={focus} className="flex gap-2">
                        <span className="text-violet-400">›</span>
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

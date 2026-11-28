import Link from "next/link";
import { ArrowUpRight, Briefcase, Calendar, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ExperienceSectionProps {
  showFullPageLink?: boolean;
}

export function ExperienceSection({
  showFullPageLink = true,
}: ExperienceSectionProps) {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <Container>
        <MotionWrapper>
          <SectionHeading
            eyebrow="Experience & Readiness"
            title="Engineering Foundations & Academic Journey"
            description="2026 Computer Science & Engineering graduate ready for entry-level software development opportunities."
            action={
              showFullPageLink ? (
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 transition-colors hover:text-violet-500 dark:text-cyan-400 dark:hover:text-cyan-300"
                >
                  Full Timeline
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              ) : null
            }
          />

          <div className="relative space-y-6 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-px before:bg-gradient-to-b before:from-violet-500/70 before:via-cyan-400/50 before:to-transparent sm:pl-8">
            {experiences.map((item) => (
              <article
                key={item.id}
                className="glass-panel relative rounded-2xl p-6 transition-colors hover:border-violet-500/40"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[1.45rem] h-3 w-3 rounded-full border-2 border-[var(--bg-canvas)] bg-cyan-400 sm:-left-[1.95rem]"
                />

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="violet">{item.type}</Badge>
                    </div>
                    <h3 className="mt-2.5 text-lg font-semibold text-[var(--text-primary)]">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-violet-600 dark:text-cyan-300">
                      <Briefcase className="h-3.5 w-3.5" />
                      {item.company}
                    </p>
                  </div>

                  <div className="space-y-1 text-xs text-[var(--text-muted)] sm:text-right">
                    <p className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.startDate} – {item.endDate}
                    </p>
                    <p className="flex items-center gap-1.5 sm:justify-end">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.location}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>

                <div className="mt-4 grid gap-4 border-t border-[var(--border-subtle)] pt-4 md:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Key Work & Practice
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {item.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="text-cyan-400">›</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Highlights & Stack
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {item.achievements.map((ach, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="text-violet-400">›</span>
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}

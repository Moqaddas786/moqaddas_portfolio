import { GraduationCap } from "lucide-react";
import { educationList } from "@/data/education";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-20">
      <Container>
        <MotionWrapper>
          <SectionHeading
            eyebrow="Education"
            title="Academic Qualification"
            description="Bachelor of Technology in Computer Science and Engineering from Galgotias University."
          />

          <div className="grid gap-6 md:grid-cols-1">
            {educationList.map((edu) => (
              <article
                key={edu.id}
                className="glass-panel flex flex-col rounded-2xl p-6 transition-colors hover:border-cyan-500/40 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/35 bg-violet-500/10 text-violet-500 dark:text-cyan-300">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant={
                        edu.status === "Currently Pursuing" ? "cyan" : "success"
                      }
                    >
                      {edu.status}
                    </Badge>
                    <Badge variant="violet">{edu.dates}</Badge>
                  </div>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-[var(--text-primary)]">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-violet-600 dark:text-cyan-300">
                  {edu.institution}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {edu.specialization}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {edu.highlights.map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-violet-400">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}

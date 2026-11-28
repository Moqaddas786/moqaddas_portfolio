import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface AboutSectionProps {
  showFullPageLink?: boolean;
}

export function AboutSection({ showFullPageLink = true }: AboutSectionProps) {
  return (
    <section id="about" className="py-16 sm:py-20">
      <Container>
        <MotionWrapper>
          <SectionHeading
            eyebrow="About Me"
            title={personalInfo.about.headline}
            action={
              showFullPageLink ? (
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 transition-colors hover:text-violet-500 dark:text-cyan-400 dark:hover:text-cyan-300"
                >
                  Read Full Profile
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              ) : null
            }
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="glass-panel flex flex-col gap-6 rounded-2xl p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-violet-500/40 bg-[var(--bg-elevated)]">
                  <Image
                    src={personalInfo.profileImage}
                    alt={`${personalInfo.name} portrait`}
                    width={224}
                    height={224}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">
                    {personalInfo.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-violet-600 dark:text-cyan-300">
                    {personalInfo.role}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    B.Tech CSE (2026) · Galgotias University
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {personalInfo.about.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="glass-panel rounded-2xl p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-violet-600 dark:text-cyan-300">
                  {personalInfo.about.philosophyTitle}
                </h3>
                <div className="mt-4 space-y-4">
                  {personalInfo.about.philosophyPoints.map((point) => (
                    <div
                      key={point.title}
                      className="border-l-2 border-violet-500/40 pl-3.5"
                    >
                      <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                        {point.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                        {point.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}

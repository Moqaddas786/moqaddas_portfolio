import Link from "next/link";
import {
  ArrowUpRight,
  Brain,
  Cloud,
  Code2,
  Layers,
  Shield,
  Sparkles,
} from "lucide-react";
import { skillDomains } from "@/data/skills";
import { Container } from "@/components/ui/Container";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const iconMap = {
  code: Code2,
  brain: Brain,
  sparkles: Sparkles,
  shield: Shield,
  cloud: Cloud,
  layers: Layers,
};

interface SkillsSectionProps {
  showFullPageLink?: boolean;
}

export function SkillsSection({ showFullPageLink = true }: SkillsSectionProps) {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <Container>
        <MotionWrapper>
          <SectionHeading
            eyebrow="Technical Skills & Interests"
            title="Core Foundations & Emerging Tech"
            description="Verified programming skills in C and Python alongside active areas of interest across Software Development, Machine Learning, Generative AI, Cybersecurity, and Cloud Computing."
            action={
              showFullPageLink ? (
                <Link
                  href="/skills"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 transition-colors hover:text-violet-500 dark:text-cyan-400 dark:hover:text-cyan-300"
                >
                  Explore Skills Page
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              ) : null
            }
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillDomains.map((domain) => {
              const Icon = iconMap[domain.iconName];
              const isViolet = domain.accent === "violet";
              return (
                <article
                  key={domain.id}
                  className="glass-panel group flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/45"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105",
                        isViolet
                          ? "border-violet-500/35 bg-violet-500/12 text-violet-500 dark:text-violet-300"
                          : "border-cyan-500/35 bg-cyan-500/12 text-cyan-600 dark:text-cyan-300"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      {domain.badgeLabel}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                    {domain.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {domain.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                    {domain.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}

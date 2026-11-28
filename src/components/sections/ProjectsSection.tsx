import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Container } from "@/components/ui/Container";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ProjectsSectionProps {
  initialLimit?: number;
  showFullPageLink?: boolean;
}

export function ProjectsSection({
  initialLimit = 3,
  showFullPageLink = true,
}: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-16 sm:py-20">
      <Container>
        <MotionWrapper>
          <SectionHeading
            eyebrow="Projects"
            title="Academic & Programming Projects"
            description="Foundational C programming projects, problem-solving practice, and academic work. Open any card for its problem statement, approach, and GitHub link."
            action={
              showFullPageLink ? (
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 transition-colors hover:text-violet-500 dark:text-cyan-400 dark:hover:text-cyan-300"
                >
                  All Projects
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              ) : null
            }
          />

          <ProjectGrid items={projects} initialLimit={initialLimit} />
        </MotionWrapper>
      </Container>
    </section>
  );
}

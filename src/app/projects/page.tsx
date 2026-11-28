import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description:
    "Academic and C programming projects by Moqaddas Akmal.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-500">
            Project Archive
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Projects &amp; Practice Work
          </h1>
          <p className="mt-4 text-base text-[var(--text-secondary)]">
            Explore projects built during B.Tech Computer Science and Engineering and programming practice. All project entries live in{" "}
            <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-xs">
              src/data/projects.ts
            </code>
            .
          </p>
        </div>

        <ProjectGrid items={projects} />
      </Container>
    </section>
  );
}

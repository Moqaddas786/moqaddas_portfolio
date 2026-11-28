import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Github, Layers } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/metadata";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildMetadata({
      title: "Project Not Found",
      path: `/projects/${slug}`,
    });
  }

  return buildMetadata({
    title: project.title,
    description: project.shortDescription,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="py-12 sm:py-16">
      <Container>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Projects
        </Link>

        <header className="mt-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="cyan">{project.category}</Badge>
            {project.featured ? <Badge variant="violet">Featured</Badge> : null}
            {project.isPlaceholder ? (
              <Badge variant="placeholder">{project.statusLabel}</Badge>
            ) : null}
          </div>

          <h1 className="mt-4 text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.overview}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={project.githubUrl} external variant="primary">
              <Github className="h-4 w-4" />
              GitHub Repository
            </Button>
            {project.liveDemoUrl ? (
              <Button href={project.liveDemoUrl} external variant="secondary">
                <ArrowUpRight className="h-4 w-4" />
                Live Demo
              </Button>
            ) : (
              <span className="inline-flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs text-[var(--text-muted)]">
                Live demo link pending
              </span>
            )}
          </div>
        </header>

        <div className="mt-10 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <Image
            src={project.thumbnail}
            alt={`${project.title} visual overview`}
            width={1200}
            height={675}
            priority
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <section className="glass-panel rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                Problem Statement
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {project.problemStatement}
              </p>
            </section>

            <section className="glass-panel rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                Solution & Engineering Approach
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {project.solution}
              </p>
            </section>

            <section className="glass-panel rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                System Architecture
              </h2>
              <p className="mt-2 text-xs text-[var(--text-muted)]">
                Replace{" "}
                <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5">
                  {project.architectureImage}
                </code>{" "}
                with your custom diagram when publishing this project.
              </p>
              <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <Image
                  src={project.architectureImage}
                  alt={`${project.title} system architecture diagram`}
                  width={960}
                  height={540}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <section className="glass-panel rounded-2xl p-6">
              <h2 className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
                <Layers className="h-4 w-4 text-violet-500" />
                Technologies Used
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section className="glass-panel rounded-2xl p-6">
              <h2 className="text-base font-semibold text-[var(--text-primary)]">
                Key Features
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
                {project.keyFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </Container>
    </article>
  );
}

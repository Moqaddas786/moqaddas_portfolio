import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import type { ProjectItem } from "@/types/project";
import { Badge } from "@/components/ui/Badge";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="glass-panel group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/45">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
      >
        <Image
          src={project.thumbnail}
          alt={`${project.title} preview graphic`}
          width={640}
          height={400}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          <Badge variant="cyan">{project.category}</Badge>
          {project.featured ? <Badge variant="violet">Featured</Badge> : null}
          {project.isPlaceholder ? (
            <Badge variant="placeholder">Placeholder</Badge>
          ) : null}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <Link
          href={`/projects/${project.slug}`}
          className="group/title inline-flex items-start justify-between gap-2"
        >
          <h3 className="text-lg font-semibold text-[var(--text-primary)] transition-colors group-hover/title:text-violet-500 dark:group-hover/title:text-cyan-300">
            {project.title}
          </h3>
          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 group-hover/title:text-cyan-400" />
        </Link>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.shortDescription}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs font-medium">
          <Link
            href={`/projects/${project.slug}`}
            className="text-violet-600 transition-colors hover:text-violet-500 dark:text-cyan-400 dark:hover:text-cyan-300"
          >
            View Case Study →
          </Link>
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              aria-label={`GitHub repository for ${project.title}`}
            >
              <Github className="h-3.5 w-3.5" />
              Code
            </a>
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
                Live
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

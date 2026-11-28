"use client";

import { useMemo, useState } from "react";
import type { ProjectCategory, ProjectItem } from "@/types/project";
import { projectCategories } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectFilter } from "@/components/projects/ProjectFilter";
import { Button } from "@/components/ui/Button";

interface ProjectGridProps {
  items: ProjectItem[];
  initialLimit?: number;
}

export function ProjectGrid({ items, initialLimit }: ProjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const visibleItems = useMemo(() => {
    if (!initialLimit || showAll) return filtered;
    return filtered.slice(0, initialLimit);
  }, [filtered, initialLimit, showAll]);

  const hasMore = Boolean(initialLimit && !showAll && filtered.length > initialLimit);

  return (
    <div className="space-y-8">
      <ProjectFilter
        categories={projectCategories}
        selected={selectedCategory}
        onSelect={(cat) => {
          setSelectedCategory(cat);
          setShowAll(false);
        }}
      />

      {visibleItems.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center text-sm text-[var(--text-secondary)]">
          No projects found in the &ldquo;{selectedCategory}&rdquo; category yet.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}

      {hasMore ? (
        <div className="flex justify-center pt-2">
          <Button variant="secondary" onClick={() => setShowAll(true)}>
            Show All {filtered.length} Projects
          </Button>
        </div>
      ) : null}
    </div>
  );
}

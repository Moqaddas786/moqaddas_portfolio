"use client";

import type { ProjectCategory } from "@/types/project";
import { cn } from "@/lib/utils";

interface ProjectFilterProps {
  categories: ("All" | ProjectCategory)[];
  selected: "All" | ProjectCategory;
  onSelect: (category: "All" | ProjectCategory) => void;
}

export function ProjectFilter({
  categories,
  selected,
  onSelect,
}: ProjectFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-2"
    >
      {categories.map((category) => {
        const active = selected === category;
        return (
          <button
            key={category}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onSelect(category)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all sm:text-sm",
              active
                ? "border-violet-500/60 bg-gradient-to-r from-violet-600/20 to-cyan-500/20 text-[var(--text-primary)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-violet-500/35 hover:text-[var(--text-primary)]"
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

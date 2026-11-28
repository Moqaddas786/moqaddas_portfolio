"use client";

import { useState } from "react";
import { Code2, Cpu, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface BlueprintMode {
  id: string;
  label: string;
  title: string;
  stack: string[];
  architecture: string[];
  accent: string;
}

const modes: BlueprintMode[] = [
  {
    id: "core-logic",
    label: "C & Logic",
    title: "Programming & Problem Solving",
    stack: ["C", "Functions", "Loops", "Arrays", "Recursion"],
    architecture: [
      "Structured user input & conditional branching",
      "Arrays, strings, and modular function design",
      "Iterative & recursive problem solving",
    ],
    accent: "from-violet-500/20 to-cyan-500/15",
  },
  {
    id: "python-dev",
    label: "Python & Dev",
    title: "Software Development Track",
    stack: ["Python", "Computational Thinking", "GitHub", "Clean Code"],
    architecture: [
      "Translating computational thinking into Python",
      "Building academic & console software projects",
      "Preparing for entry-level engineering teams",
    ],
    accent: "from-cyan-500/20 to-violet-500/15",
  },
  {
    id: "ai-interests",
    label: "AI & Cloud",
    title: "Emerging Areas of Interest",
    stack: ["Machine Learning", "Generative AI", "Cybersecurity", "Cloud"],
    architecture: [
      "Continuing to build practical AI-related skills",
      "Exploring ML, GenAI, Cloud & Cybersecurity",
      "Grounded in B.Tech CSE fundamentals (2026)",
    ],
    accent: "from-violet-500/20 to-emerald-500/15",
  },
];

const orbitLabels = [
  { label: "C", angleClass: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" },
  { label: "Python", angleClass: "top-1/2 right-0 translate-x-1/2 -translate-y-1/2" },
  { label: "AI / ML", angleClass: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" },
  { label: "Cloud", angleClass: "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2" },
];

export function HeroVisual() {
  const [selectedId, setSelectedId] = useState<string>(modes[0]!.id);
  const active = modes.find((m) => m.id === selectedId) ?? modes[0]!;

  return (
    <div className="relative mx-auto flex w-full max-w-md items-center justify-center py-6 lg:max-w-lg">
      <div
        aria-hidden="true"
        className="animate-orbit-slow pointer-events-none absolute hidden h-[27rem] w-[27rem] rounded-full border border-dashed border-violet-500/20 lg:block"
      >
        {orbitLabels.map((item) => (
          <div key={item.label} className={cn("absolute", item.angleClass)}>
            <span className="animate-orbit-counter inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)] shadow-sm">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <div className="glass-panel relative z-10 w-full overflow-hidden rounded-2xl p-5 shadow-xl sm:p-6">
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-br opacity-80 transition-all duration-300",
            active.accent
          )}
        />

        <div className="relative space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-violet-500/35 bg-[var(--bg-surface)] text-violet-500 dark:text-cyan-300">
                {active.id === "core-logic" ? (
                  <Code2 className="h-3.5 w-3.5" />
                ) : active.id === "ai-interests" ? (
                  <Sparkles className="h-3.5 w-3.5" />
                ) : (
                  <Cpu className="h-3.5 w-3.5" />
                )}
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Skill Blueprint
                </p>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {active.title}
                </p>
              </div>
            </div>
            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan-700 dark:text-cyan-300">
              Interactive
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Explore engineering focus areas"
            className="grid grid-cols-3 gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 p-1"
          >
            {modes.map((mode) => {
              const isSelected = mode.id === active.id;
              return (
                <button
                  key={mode.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(mode.id)}
                  className={cn(
                    "rounded-lg px-2 py-1.5 text-xs font-medium transition-all",
                    isSelected
                      ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/75 p-3">
            <svg
              viewBox="0 0 320 96"
              className="h-20 w-full"
              role="img"
              aria-label={`Abstract architecture diagram for ${active.title}`}
            >
              <defs>
                <linearGradient id="ak-node-line" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.8" />
                </linearGradient>
              </defs>
              <path
                d="M36 48 C 90 18, 120 18, 160 48 C 200 78, 230 78, 284 48"
                fill="none"
                stroke="url(#ak-node-line)"
                strokeWidth="2"
              />
              <path
                d="M36 48 C 90 78, 120 78, 160 48 C 200 18, 230 18, 284 48"
                fill="none"
                stroke="url(#ak-node-line)"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <circle cx="36" cy="48" r="8" fill="#8b5cf6" fillOpacity="0.25" stroke="#8b5cf6" strokeWidth="1.5" />
              <circle cx="160" cy="48" r="11" fill="#22d3ee" fillOpacity="0.2" stroke="#22d3ee" strokeWidth="1.75" />
              <circle cx="284" cy="48" r="8" fill="#8b5cf6" fillOpacity="0.25" stroke="#a78bfa" strokeWidth="1.5" />
              <text x="36" y="74" textAnchor="middle" fill="currentColor" className="fill-[var(--text-muted)] text-[9px] font-mono">
                LOGIC
              </text>
              <text x="160" y="78" textAnchor="middle" fill="currentColor" className="fill-[var(--text-secondary)] text-[9px] font-mono">
                COMPUTATION
              </text>
              <text x="284" y="74" textAnchor="middle" fill="currentColor" className="fill-[var(--text-muted)] text-[9px] font-mono">
                SOFTWARE
              </text>
            </svg>
          </div>

          <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
            {active.architecture.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3">
            {active.stack.map((tech) => (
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
    </div>
  );
}

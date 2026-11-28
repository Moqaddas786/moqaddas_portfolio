"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Command, Search, X } from "lucide-react";

interface PaletteItem {
  label: string;
  subtitle: string;
  href: string;
  keywords: string;
}

const paletteItems: PaletteItem[] = [
  {
    label: "Home",
    subtitle: "Overview, hero, and highlighted sections",
    href: "/",
    keywords: "home overview landing",
  },
  {
    label: "About Me",
    subtitle: "Background, B.Tech & M.Tech journey, engineering philosophy",
    href: "/about",
    keywords: "about bio philosophy education",
  },
  {
    label: "Projects",
    subtitle: "AI, Generative AI, Cloud, Cybersecurity, and Web builds",
    href: "/projects",
    keywords: "projects portfolio case studies",
  },
  {
    label: "Experience & Internships",
    subtitle: "Internship timeline and engineering focus",
    href: "/experience",
    keywords: "experience internships work timeline",
  },
  {
    label: "Technical Skills",
    subtitle: "Python, ML, GenAI, Cybersecurity, Cloud, Software Engineering",
    href: "/skills",
    keywords: "skills stack python ml genai cloud security",
  },
  {
    label: "Certifications & Achievements",
    subtitle: "Credentials and recognitions gallery",
    href: "/certifications",
    keywords: "certifications certificates awards",
  },
  {
    label: "Contact",
    subtitle: "Get in touch for engineering or AI roles",
    href: "/contact",
    keywords: "contact email message hire",
  },
  {
    label: "Privacy Policy",
    subtitle: "Data handling and privacy notice",
    href: "/privacy",
    keywords: "privacy policy legal",
  },
];

export function CommandPaletteButton() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return paletteItems;
    return paletteItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    );
  }, [query]);

  function navigateTo(href: string) {
    setOpen(false);
    setQuery("");
    router.push(href);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open quick navigation command palette"
        className="hidden h-9 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs text-[var(--text-secondary)] transition-colors hover:border-violet-500/40 hover:text-[var(--text-primary)] lg:inline-flex"
      >
        <Command className="h-3.5 w-3.5" />
        <span className="font-mono text-[11px]">Ctrl K</span>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette navigation"
        >
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="glass-panel relative w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl">
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
              <Search className="h-4 w-4 text-[var(--text-muted)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page or section..."
                aria-label="Search navigation commands"
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
              {results.length === 0 ? (
                <li className="px-3 py-6 text-center text-sm text-[var(--text-muted)]">
                  No matching destinations.
                </li>
              ) : (
                results.map((item) => (
                  <li key={item.href}>
                    <button
                      type="button"
                      onClick={() => navigateTo(item.href)}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-violet-500/12"
                    >
                      <div>
                        <p className="text-sm font-medium text-[var(--text-primary)]">
                          {item.label}
                        </p>
                        <p className="text-xs text-[var(--text-muted)]">
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}

"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Download, X } from "lucide-react";
import type { NavItem } from "@/types/portfolio";
import { personalInfo } from "@/data/personal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  pathname: string;
  activeSection: string;
}

export function MobileMenu({
  open,
  onClose,
  items,
  pathname,
  activeSection,
}: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="glass-panel fixed top-4 right-4 left-4 rounded-2xl p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
            Navigation
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex flex-col gap-1" aria-label="Mobile links">
          {items.map((item) => {
            const isHome = pathname === "/";
            const href =
              isHome && item.sectionId
                ? item.sectionId === "home"
                  ? "#home"
                  : `#${item.sectionId}`
                : item.href;

            const isActive = isHome
              ? activeSection === item.sectionId
              : pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={href}
                onClick={onClose}
                className={cn(
                  "rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-violet-500/15 text-violet-600 dark:text-cyan-300"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/certifications"
            onClick={onClose}
            className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
          >
            Certifications
          </Link>
        </nav>

        <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
          <Button
            href={personalInfo.resumePath}
            download={personalInfo.resumeDownloadName}
            variant="primary"
            className="w-full"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </Button>
        </div>
      </div>
    </div>
  );
}

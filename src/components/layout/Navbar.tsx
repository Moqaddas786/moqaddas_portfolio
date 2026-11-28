"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { Download, Menu } from "lucide-react";
import { navItems } from "@/data/navigation";
import { personalInfo } from "@/data/personal";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CommandPaletteButton } from "@/components/layout/CommandPalette";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomePage = pathname === "/";

  const sectionIds = useMemo(
    () =>
      navItems
        .map((item) => item.sectionId)
        .filter((id): id is string => Boolean(id)),
    []
  );

  const activeSection = useActiveSection(sectionIds, isHomePage);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 font-display text-sm font-bold tracking-tight text-[var(--text-primary)]"
          aria-label={`${personalInfo.name} — Home`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/40 bg-gradient-to-br from-violet-600/25 to-cyan-500/20 font-mono text-xs font-bold text-[var(--text-primary)] transition-transform duration-200 group-hover:scale-105">
            {personalInfo.monogram}
          </span>
          <span className="hidden sm:inline">{personalInfo.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const href =
              isHomePage && item.sectionId
                ? item.sectionId === "home"
                  ? "#home"
                  : `#${item.sectionId}`
                : item.href;

            const isActive = isHomePage
              ? activeSection === item.sectionId
              : pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 bottom-0 left-2.5 h-0.5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <CommandPaletteButton />
          <ThemeToggle />
          <div className="hidden sm:block">
            <Button
              href={personalInfo.resumePath}
              download={personalInfo.resumeDownloadName}
              variant="secondary"
              size="sm"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </Container>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={navItems}
        pathname={pathname}
        activeSection={activeSection}
      />
    </header>
  );
}

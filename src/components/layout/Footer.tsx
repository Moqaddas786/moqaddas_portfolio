import Link from "next/link";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { footerSecondaryLinks, navItems } from "@/data/navigation";
import { personalInfo } from "@/data/personal";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const activeSocials = personalInfo.socials.filter((s) => !s.isPlaceholder);

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 py-10">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-base font-bold text-[var(--text-primary)]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/40 bg-gradient-to-br from-violet-600/20 to-cyan-500/15 font-mono text-xs">
                {personalInfo.monogram}
              </span>
              <span>{personalInfo.name}</span>
            </Link>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              {personalInfo.role} · {personalInfo.availabilityStatus}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[var(--text-secondary)]"
          >
            {[...navItems, ...footerSecondaryLinks].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[var(--text-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {activeSocials.map((social) => {
              const Icon =
                social.platform === "github"
                  ? Github
                  : social.platform === "linkedin"
                    ? Linkedin
                    : Mail;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.platform === "email" ? undefined : "_blank"}
                  rel={
                    social.platform === "email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] transition-colors hover:border-violet-500/40 hover:text-[var(--text-primary)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-cyan-500/40 hover:text-[var(--text-primary)]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p>
            Built with Next.js App Router, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </Container>
    </footer>
  );
}

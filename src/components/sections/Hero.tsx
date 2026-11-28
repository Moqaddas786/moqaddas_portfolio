import Image from "next/image";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroVisual } from "@/components/sections/HeroVisual";

export function Hero() {
  const github = personalInfo.socials.find((s) => s.platform === "github");
  const linkedin = personalInfo.socials.find((s) => s.platform === "linkedin");

  return (
    <section id="home" className="relative py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <Badge variant="success">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-400"
                  aria-hidden="true"
                />
                {personalInfo.availabilityStatus}
              </Badge>
              <Badge variant="violet">B.Tech CSE · Galgotias University (2026)</Badge>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-violet-500/40 bg-[var(--bg-surface)] sm:h-20 sm:w-20">
                <Image
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  width={160}
                  height={160}
                  priority
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
                {personalInfo.heroHeading}
              </h1>
            </div>

            <p className="mt-5 bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400 bg-clip-text text-xl font-semibold text-transparent sm:text-2xl">
              {personalInfo.heroSubheading}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {personalInfo.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#projects" size="lg" variant="primary">
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#contact" size="lg" variant="secondary">
                <Mail className="h-4 w-4" />
                Contact Me
              </Button>
              <Button
                href={personalInfo.resumePath}
                download={personalInfo.resumeDownloadName}
                size="lg"
                variant="outline"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]">
              {github ? (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 transition-colors hover:border-violet-500/40 hover:text-[var(--text-primary)]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              ) : null}

              {linkedin && !linkedin.isPlaceholder ? (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 transition-colors hover:border-cyan-500/40 hover:text-[var(--text-primary)]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              ) : null}

              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 transition-colors hover:border-cyan-500/40 hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" />
                <span>{personalInfo.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}

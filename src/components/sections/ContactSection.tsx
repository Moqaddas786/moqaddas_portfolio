import { Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { Badge } from "@/components/ui/Badge";
import { ContactForm } from "@/components/ui/ContactForm";
import { Container } from "@/components/ui/Container";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactSection() {
  const github = personalInfo.socials.find((s) => s.platform === "github");
  const linkedin = personalInfo.socials.find((s) => s.platform === "linkedin");

  return (
    <section id="contact" className="py-16 sm:py-20">
      <Container>
        <MotionWrapper>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Connect"
            description="Open to entry-level software development opportunities and collaborative technical projects. Reach out directly via email, GitHub, or the contact form below."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="glass-panel rounded-2xl p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="success">{personalInfo.availabilityStatus}</Badge>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
                  Direct Channels
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  Connect directly via verified email or GitHub.
                </p>

                <div className="mt-5 space-y-3">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-sm transition-colors hover:border-violet-500/40"
                  >
                    <span className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-violet-500" />
                      <span className="truncate font-medium text-[var(--text-primary)]">
                        {personalInfo.email}
                      </span>
                    </span>
                  </a>

                  {github ? (
                    <a
                      href={github.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-sm transition-colors hover:border-violet-500/40"
                    >
                      <span className="flex items-center gap-3">
                        <Github className="h-4 w-4 text-violet-500" />
                        <span className="font-medium text-[var(--text-primary)]">
                          {github.handle}
                        </span>
                      </span>
                    </a>
                  ) : null}

                  {linkedin && !linkedin.isPlaceholder ? (
                    <a
                      href={linkedin.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-sm transition-colors hover:border-cyan-500/40"
                    >
                      <span className="flex items-center gap-3">
                        <Linkedin className="h-4 w-4 text-cyan-500" />
                        <span className="font-medium text-[var(--text-primary)]">
                          LinkedIn Profile
                        </span>
                      </span>
                    </a>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}

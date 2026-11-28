import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, ExternalLink } from "lucide-react";
import { certifications } from "@/data/certifications";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface CertificationsSectionProps {
  showFullPageLink?: boolean;
}

export function CertificationsSection({
  showFullPageLink = true,
}: CertificationsSectionProps) {
  return (
    <section id="certifications" className="py-16 sm:py-20">
      <Container>
        <MotionWrapper>
          <SectionHeading
            eyebrow="Certifications"
            title="Verified Learning Credentials"
            description="Completed programming and computational thinking certifications from HCL GUVI."
            action={
              showFullPageLink ? (
                <Link
                  href="/certifications"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 transition-colors hover:text-violet-500 dark:text-cyan-400 dark:hover:text-cyan-300"
                >
                  View All Credentials
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              ) : null
            }
          />

          <div className="grid gap-6 md:grid-cols-2">
            {certifications.map((cert) => (
              <article
                key={cert.id}
                className="glass-panel flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40"
              >
                <div className="relative aspect-[16/9] w-full border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                  <Image
                    src={cert.imagePath}
                    alt={`${cert.title} certificate preview`}
                    width={640}
                    height={360}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge variant="violet">{cert.credentialType}</Badge>
                    <Badge variant="success">{cert.issuer}</Badge>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start gap-2">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
                  </div>

                  <p className="mt-2 text-xs font-medium text-[var(--text-secondary)]">
                    Issued by {cert.issuer}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {cert.issueDate}
                  </p>

                  <p className="mt-3 flex-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {cert.notes}
                  </p>

                  {cert.verificationUrl ? (
                    <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-600 hover:text-cyan-500 dark:text-cyan-400"
                      >
                        Verify Credential
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}

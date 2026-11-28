import type { Metadata } from "next";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Certifications",
  description:
    "HCL GUVI certifications in 100 Days of C Programming and Computational Thinking for Moqaddas Akmal.",
  path: "/certifications",
});

export default function CertificationsPage() {
  return (
    <>
      <section className="pt-14 sm:pt-16">
        <Container>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-500">
            Credentials
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Certifications
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
            Verified certifications from HCL GUVI, centralized in{" "}
            <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-xs">
              src/data/certifications.ts
            </code>
            .
          </p>
        </Container>
      </section>

      <CertificationsSection showFullPageLink={false} />
    </>
  );
}

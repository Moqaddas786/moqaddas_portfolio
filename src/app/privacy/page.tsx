import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "Privacy policy and data handling practices for Moqaddas Akmal's portfolio.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-500">
          Legal &amp; Transparency
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Last updated: 2026
        </p>

        <div className="glass-panel mt-8 space-y-6 rounded-2xl p-6 text-sm leading-relaxed text-[var(--text-secondary)] sm:p-8">
          <section>
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              1. Minimal Data Collection
            </h2>
            <p className="mt-2">
              This portfolio website does not run third-party advertising trackers, behavioral profiling scripts, or analytics cookies by default.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              2. Contact Form Submissions
            </h2>
            <p className="mt-2">
              When you submit the contact form, your name, email address, subject, and message are validated and forwarded solely to the configured contact delivery provider so Moqaddas Akmal can respond to your inquiry.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              3. Local Preferences
            </h2>
            <p className="mt-2">
              Your light/dark theme selection is stored strictly in your browser&apos;s local storage under the key{" "}
              <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-xs">
                ak-theme
              </code>{" "}
              and is never transmitted to a server.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              4. External Links
            </h2>
            <p className="mt-2">
              Links to external platforms such as GitHub are governed by those respective platforms&apos; privacy policies.
            </p>
          </section>
        </div>
      </Container>
    </section>
  );
}

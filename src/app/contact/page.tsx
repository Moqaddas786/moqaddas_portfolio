import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Moqaddas Akmal for entry-level software development opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="pt-14 sm:pt-16">
        <Container>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-500">
            Connect
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Contact Moqaddas Akmal
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
            Open to entry-level software development roles. Reach out at moqaddasakmal@gmail.com or via the form below.
          </p>
        </Container>
      </section>

      <ContactSection />
    </>
  );
}

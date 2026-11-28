import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <Container className="py-24">
      <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Loading content">
        <div className="h-5 w-36 rounded-full bg-[var(--bg-elevated)]" />
        <div className="h-12 w-2/3 rounded-2xl bg-[var(--bg-elevated)]" />
        <div className="h-6 w-1/2 rounded-xl bg-[var(--bg-elevated)]" />
        <div className="grid gap-6 pt-6 md:grid-cols-3">
          <div className="h-56 rounded-2xl bg-[var(--bg-elevated)]" />
          <div className="h-56 rounded-2xl bg-[var(--bg-elevated)]" />
          <div className="h-56 rounded-2xl bg-[var(--bg-elevated)]" />
        </div>
      </div>
    </Container>
  );
}

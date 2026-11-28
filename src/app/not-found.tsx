import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFoundPage() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <div className="glass-panel max-w-lg rounded-2xl p-8 sm:p-10">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/35 bg-violet-500/10 text-violet-500 dark:text-cyan-300">
          <Compass className="h-6 w-6" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-500">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Route Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          The page you requested does not exist or may have moved. Use the navigation bar or return home to explore Moqaddas Akmal&apos;s portfolio.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
          <Button href="/projects" variant="secondary">
            Browse Projects
          </Button>
        </div>
      </div>
    </Container>
  );
}

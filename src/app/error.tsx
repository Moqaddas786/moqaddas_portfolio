"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary caught:", error);
  }, [error]);

  return (
    <Container className="flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
      <div className="glass-panel max-w-md rounded-2xl p-8">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-rose-500/35 bg-rose-500/10 text-rose-500">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          An unexpected error occurred while rendering this view. You can retry or return to the homepage.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button onClick={reset} variant="primary">
            <RotateCcw className="h-4 w-4" />
            Try Again
          </Button>
          <Button href="/" variant="secondary">
            Go Home
          </Button>
        </div>
      </div>
    </Container>
  );
}

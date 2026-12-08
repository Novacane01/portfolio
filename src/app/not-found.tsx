import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60svh] flex-col items-start justify-center py-20">
      <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[var(--color-text-primary)]">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-base text-[var(--color-text-secondary)]">
        That page doesn&apos;t exist or may have moved. Head back to the main portfolio to explore
        work experience and case studies.
      </p>
      <Link
        href="/"
        className="pressable mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--color-accent-solid)] px-4 py-2.5 text-sm font-medium text-[var(--color-accent-ink)] hover-accent-solid"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        <span>Return to portfolio</span>
      </Link>
    </section>
  );
}

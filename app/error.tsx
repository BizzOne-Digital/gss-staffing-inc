"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="section">
      <div className="container-site max-w-2xl text-center">
        <h1 className="h-section">Something went wrong</h1>
        <p className="lead mt-4 text-muted">Please try again. If the problem continues, return to the home page.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={reset} className="btn-primary">
            <RotateCcw className="size-[18px]" aria-hidden="true" /> Try again
          </button>
          <Link href="/" className="btn-outline">Back to Home</Link>
        </div>
      </div>
    </section>
  );
}

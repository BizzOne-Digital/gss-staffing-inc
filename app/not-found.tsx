import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-site max-w-2xl text-center">
        <p className="font-display text-7xl font-extrabold text-teal-600">404</p>
        <h1 className="h-section mt-4">Page not found</h1>
        <p className="lead mt-4 text-muted">The page you are looking for does not exist or has moved.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="size-[18px]" aria-hidden="true" /> Back to Home
          </Link>
          <Link href="/contact" className="btn-outline">
            <Mail className="size-[18px]" aria-hidden="true" /> Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

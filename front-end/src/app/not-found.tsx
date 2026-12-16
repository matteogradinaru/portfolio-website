import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="section">
      <p
        style={{
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.95rem",
          fontWeight: 600,
          color: "var(--node-blue)",
          marginBottom: "10px",
        }}
      >
        404
      </p>
      <h1
        className="section-title"
        style={{
          fontSize: "2.5rem",
          marginBottom: "16px",
          color: "var(--heading-color)",
        }}
      >
        Page not found
      </h1>
      <p
        className="prose-measure"
        style={{
          fontSize: "1.1rem",
          lineHeight: "1.7",
          color: "var(--text-muted)",
          marginBottom: "32px",
        }}
      >
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
        <Link href="/" className="not-found-link not-found-link-primary">
          Back to Home
        </Link>
        <Link
          href="/projects"
          className="not-found-link not-found-link-secondary"
        >
          View Projects
        </Link>
      </div>
    </section>
  );
}

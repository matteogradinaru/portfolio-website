import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy | Matteo's Portfolio",
  description: "Privacy notice for Matteo Gradinaru's portfolio website.",
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <h1
        className="section-title"
        style={{
          fontSize: "2.5rem",
          marginBottom: "20px",
          color: "var(--heading-color)",
        }}
      >
        Privacy
      </h1>

      <div
        className="prose-measure"
        style={{
          fontSize: "1.05rem",
          lineHeight: "1.7",
          color: "var(--text-main)",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        <p>
          This portfolio website is a static informational site maintained by
          Matteo Gradinaru. It does not require an account, does not collect
          form submissions, and does not use advertising trackers or third-party
          analytics.
        </p>

        <div>
          <h2
            style={{
              fontSize: "1.2rem",
              marginBottom: "8px",
              color: "var(--heading-color)",
            }}
          >
            Local Browser Storage
          </h2>
          <p style={{ color: "var(--text-muted)" }}>
            When you switch between light and dark mode, your preference is
            saved locally in your browser&apos;s storage so it persists across
            visits. This value never leaves your device.
          </p>
        </div>

        <div>
          <h2
            style={{
              fontSize: "1.2rem",
              marginBottom: "8px",
              color: "var(--heading-color)",
            }}
          >
            Server Logs &amp; External Links
          </h2>
          <p style={{ color: "var(--text-muted)" }}>
            The hosting provider may automatically record standard request logs
            (such as IP address, user agent, and timestamp) to keep the site
            reliable and secure. Links to external platforms such as GitHub and
            LinkedIn are subject to their own privacy policies once you leave
            this site.
          </p>
        </div>

        <div>
          <h2
            style={{
              fontSize: "1.2rem",
              marginBottom: "8px",
              color: "var(--heading-color)",
            }}
          >
            Contact
          </h2>
          <p style={{ color: "var(--text-muted)" }}>
            If you have any questions about this notice, you can reach me via
            the{" "}
            <Link
              href="/contact"
              style={{
                color: "var(--node-blue)",
                textDecoration: "underline",
                textUnderlineOffset: "3px",
              }}
            >
              Contact page
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

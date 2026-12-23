import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Privacy notice and academic disclaimer for Matteo Gradinaru's portfolio website.",
};

const linkStyle = {
  color: "var(--node-blue)",
  textDecoration: "underline",
  textUnderlineOffset: "3px",
} as const;

const headingStyle = {
  fontSize: "1.2rem",
  marginBottom: "8px",
  color: "var(--heading-color)",
} as const;

export default function PrivacyPage() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

  return (
    <section className="section">
      <h1
        className="section-title"
        style={{
          fontSize: "2.5rem",
          marginBottom: "10px",
          color: "var(--heading-color)",
        }}
      >
        Privacy &amp; Disclaimer
      </h1>
      <p
        style={{
          fontSize: "0.9rem",
          color: "var(--text-light)",
          marginBottom: "30px",
        }}
      >
        Last updated: December 23, 2026
      </p>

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
        <div>
          <h2 style={headingStyle}>Controller &amp; Contact</h2>
          <p style={{ color: "var(--text-muted)" }}>
            This personal portfolio is operated by Matteo Gradinaru. For privacy
            questions or data requests, reach out{" "}
            {contactEmail ? (
              <>
                at{" "}
                <a href={`mailto:${contactEmail}`} style={linkStyle}>
                  {contactEmail}
                </a>{" "}
                or via the{" "}
              </>
            ) : (
              "via the "
            )}
            <Link href="/contact" style={linkStyle}>
              Contact page
            </Link>
            .
          </p>
        </div>

        <div>
          <h2 style={headingStyle}>No Tracking &amp; Strictly Necessary Storage</h2>
          <p style={{ color: "var(--text-muted)" }}>
            This site uses zero analytics trackers, advertising cookies, or
            external font CDNs; fonts are self-hosted at build time. The only
            application storage used is a strictly necessary{" "}
            <code>localStorage</code> entry (<code>theme</code>) to remember
            your light or dark mode preference on your device. Because traffic
            is proxied through Cloudflare for DDoS and bot protection,
            Cloudflare may set strictly necessary security cookies (such as{" "}
            <code>__cf_bm</code> or <code>cf_clearance</code>) and run an edge
            bot-detection check under GDPR Art. 6(1)(f). No consent banner is
            required for strictly necessary security and preference storage.
          </p>
        </div>

        <div>
          <h2 style={headingStyle}>Edge Proxy &amp; Server Access Logs</h2>
          <p style={{ color: "var(--text-muted)" }}>
            Traffic is routed through Cloudflare for TLS termination, DDoS
            mitigation, and bot filtering, and then forwarded to the self-hosted
            reverse proxy. Standard HTTP access logs (IP address, timestamp,
            requested path, and user agent) are recorded strictly for security
            and troubleshooting under GDPR Art. 6(1)(f) (legitimate interest).
            Origin logs are rotated and deleted within 14 days (or
            IP-anonymized) and are never used for profiling or marketing.
          </p>
        </div>

        <div>
          <h2 style={headingStyle}>Direct Email &amp; External Links</h2>
          <p style={{ color: "var(--text-muted)" }}>
            If you contact me directly via <code>mailto:</code>, your message
            and email address are used solely to reply to your inquiry. External
            links to platforms such as LinkedIn and GitHub leave this site and
            are governed by their own privacy policies.
          </p>
        </div>

        <div>
          <h2 style={headingStyle}>Your GDPR Rights</h2>
          <p style={{ color: "var(--text-muted)" }}>
            Under the GDPR, you have the right to request access, rectification,
            erasure, or objection regarding any personal data I hold about you.
            You also have the right to lodge a complaint with the Belgian Data
            Protection Authority (APD / GBA) at{" "}
            <a
              href="https://www.dataprotectionauthority.be"
              target="_blank"
              rel="noopener noreferrer"
              style={linkStyle}
            >
              dataprotectionauthority.be
            </a>
            .
          </p>
        </div>

        <div>
          <h2 style={headingStyle}>Academic &amp; Lab Disclaimer</h2>
          <p style={{ color: "var(--text-muted)" }}>
            This is a personal, non-commercial portfolio. The KU Leuven Event
            Registration project showcased here was built as UCLL academic
            student coursework and is not an official KU Leuven portal. All
            network topologies, IP addresses, and device configurations shown on
            this site come from simulated lab environments using private or
            documentation address ranges, with no real credentials or production
            data.
          </p>
        </div>
      </div>
    </section>
  );
}

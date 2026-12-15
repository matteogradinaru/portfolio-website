"use client";

import { useState } from "react";
import { Mail, Copy, Check, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

function LinkedInIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--heading-color)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--heading-color)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "testmail@example.com";

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable (e.g. insecure context or denied permission)
    }
  };

  return (
    <section
      className="section"
      style={{ textAlign: "left", maxWidth: "800px" }}
    >
      <h2
        className="section-title"
        style={{
          fontSize: "2.5rem",
          marginBottom: "20px",
          color: "var(--heading-color)",
        }}
      >
        Let's Connect
      </h2>
      <p
        className="prose-measure"
        style={{
          marginBottom: "40px",
          fontSize: "1.15rem",
          lineHeight: "1.7",
          color: "var(--text-main)",
        }}
      >
        The best projects start with a simple conversation. Find me on any of
        the platforms below and let’s connect.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {/* Email */}
        <div
          className="contact-card"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <a
            href={`mailto:${email}`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              flexGrow: 1,
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div className="contact-icon-wrapper">
              <Mail size={22} color="var(--heading-color)" aria-hidden="true" />
            </div>
            <div>
              <span className="contact-text-label">Email</span>
              <span className="contact-text-value">{email}</span>
            </div>
          </a>

          <Button
            onClick={handleCopy}
            title="Copy to clipboard"
            aria-label="Copy email to clipboard"
            aria-live="polite"
          >
            {copied ? (
              <>
                <Check size={16} color="#10B981" aria-hidden="true" />
                <span
                  style={{
                    fontSize: "0.9rem",
                    color: "#10B981",
                    fontWeight: 600,
                  }}
                >
                  Copied!
                </span>
              </>
            ) : (
              <>
                <Copy size={16} color="var(--heading-color)" aria-hidden="true" />
                <span
                  style={{ fontSize: "0.9rem", color: "var(--heading-color)" }}
                >
                  Copy
                </span>
              </>
            )}
          </Button>
        </div>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/gradinaru-matteo"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <div className="contact-icon-wrapper">
              <LinkedInIcon />
            </div>
            <div>
              <span className="contact-text-label">LinkedIn</span>
              <span className="contact-text-value">gradinaru-matteo</span>
            </div>
          </div>

          <ExternalLink
            size={16}
            color="var(--heading-color)"
            style={{ opacity: 0.6, marginRight: "5px" }}
            aria-hidden="true"
          />
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/matteogradinaru"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <div className="contact-icon-wrapper">
              <GitHubIcon />
            </div>
            <div>
              <span className="contact-text-label">GitHub</span>
              <span className="contact-text-value">matteogradinaru</span>
            </div>
          </div>

          <ExternalLink
            size={16}
            color="var(--heading-color)"
            style={{ opacity: 0.6, marginRight: "5px" }}
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}

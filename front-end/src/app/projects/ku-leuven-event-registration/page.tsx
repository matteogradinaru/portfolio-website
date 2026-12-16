import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectNav } from "@/components/layout/ProjectNav";
import ScreenshotGallery from "@/components/ui/ScreenshotGallery";

export const metadata: Metadata = {
  title: "KU Leuven Event Registration & Attendance Management System",
  description:
    "A full-stack agile web application built for KU Leuven event coordinators. Features a chatbot-style registration flow, automated secure QR emails, and a live web check-in console with sound-alert scanner feedback.",
};

const screenshots = [
  { src: "/s1.png", title: "Login Interface" },
  { src: "/s2.png", title: "Admin Dashboard" },
  { src: "/s3.png", title: "User view registration" },
  { src: "/s4.png", title: "Registration Chatbot" },
  { src: "/s5.png", title: "QR Code Scanner" },
] as const;

export default function KuLeuvenEventRegistration() {
  return (
    <section className="section">
      <div style={{ marginBottom: "25px" }}>
        <Link href="/projects" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" /> Back to Projects
        </Link>
      </div>

      <h1
        className="section-title"
        style={{ margin: "10px 0 5px 0", color: "var(--heading-color)" }}
      >
        KU Leuven Event Registration & Attendance Management System
      </h1>
      <p
        style={{
          color: "var(--node-purple)",
          fontWeight: "600",
          fontSize: "1rem",
          marginBottom: "15px",
        }}
      >
        Agile Full-Stack Software Development Project
      </p>

      <div
        style={{
          color: "var(--text-main)",
          fontSize: "1.05rem",
          lineHeight: "1.6",
          marginBottom: "30px",
        }}
      >
        <p style={{ marginBottom: "15px" }}>
          This system is a multi-role full-stack application built for KU Leuven
          to coordinate trial course registrations for prospective students.
          Developed in an agile scrum team of 6 students (3 juniors, 3 seniors),
          I worked as a Junior Developer focusing on the Spring Boot backend API
          development and the Next.js / TypeScript frontend components.
        </p>
        <p style={{ marginBottom: "15px" }}>
          Key modules include a highly interactive, chatbot-style sliding
          registration panel that parses address validation rules dynamically,
          automated HTML email confirmations containing a ZXing secure check-in
          QR code attachment, and an administrative portal providing XML
          imports/exports alongside color theme customizations.
        </p>
        <p>
          Additionally, we developed a real-time webcam-based QR code check-in
          console for physical event organizers using browser camera scanning
          and sound chime integrations to log attendees instantly.
        </p>
      </div>

      <div style={{ margin: "40px 0" }}>
        <h2
          style={{
            fontSize: "1.5rem",
            marginBottom: "10px",
            color: "var(--heading-color)",
          }}
        >
          System Screenshots
        </h2>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.9rem",
            marginBottom: "15px",
          }}
        >
          Click on any slide to open the fullscreen lightbox viewer and browse
          the system interfaces:
        </p>

        <ScreenshotGallery screenshots={screenshots} />
      </div>

      <div
        style={{
          marginTop: "40px",
          borderTop: "1px solid var(--border-color)",
          paddingTop: "30px",
        }}
      >
        <h3 style={{ marginBottom: "15px", color: "var(--heading-color)" }}>
          Technical Highlights & Features
        </h3>
        <ul
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "15px",
            padding: 0,
          }}
        >
          <li
            className="static-card"
            style={{
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 0,
            }}
          >
            <strong style={{ color: "var(--heading-color)" }}>
              Conversational Chat Form
            </strong>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--text-muted)",
                marginTop: "5px",
              }}
            >
              Replaced static registration inputs with a dynamic conversational
              UI. Enforces a 10-minute timeout reservation window.
            </p>
          </li>
          <li
            className="static-card"
            style={{
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 0,
            }}
          >
            <strong style={{ color: "var(--heading-color)" }}>
              Secure QR Code Generator
            </strong>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--text-muted)",
                marginTop: "5px",
              }}
            >
              Leveraged Java ZXing libraries and mail-send profiles to construct
              encrypted token QR attachments in automated HTML emails.
            </p>
          </li>
          <li
            className="static-card"
            style={{
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 0,
            }}
          >
            <strong style={{ color: "var(--heading-color)" }}>
              In-Browser Camera Scanning
            </strong>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--text-muted)",
                marginTop: "5px",
              }}
            >
              Integrated camera readers with custom audio chime feedback and
              duplicate-scan protection to enable smooth reception operations.
            </p>
          </li>
          <li
            className="static-card"
            style={{
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 0,
            }}
          >
            <strong style={{ color: "var(--heading-color)" }}>
              Security & Imports
            </strong>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--text-muted)",
                marginTop: "5px",
              }}
            >
              Configured JWT stateless route policies in Spring Security, XML
              parser uploads using Jackson XmlMapper, and PostgreSQL databases.
            </p>
          </li>
        </ul>
      </div>

      <ProjectNav currentSlug="ku-leuven-event-registration" />
    </section>
  );
}

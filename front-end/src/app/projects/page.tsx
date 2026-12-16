import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { PROJECTS } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected IT infrastructure, enterprise routing, wireless security, IoT DevOps, and full-stack software projects by Matteo Gradinaru.",
};

export default function Projects() {
  return (
    <section className="section">
      <div style={{ textAlign: "left", marginBottom: "45px" }}>
        <h1
          className="section-title"
          style={{
            fontSize: "2.5rem",
            marginBottom: "20px",
            color: "var(--heading-color)",
          }}
        >
          My Projects
        </h1>
        <p
          style={{
            fontSize: "1.15rem",
            color: "var(--text-main)",
            maxWidth: "700px",
            lineHeight: "1.7",
          }}
        >
          Here is a selection of the projects I've worked on. They cover
          everything from setting up enterprise routing tables and configuring
          secure wireless networks to building full-stack applications and
          working with IoT devices. Click on any card below to read the details
          or play around with the interactive topologies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project) => (
          <div
            key={project.slug}
            className="contact-card project-card"
            style={{ "--project-accent": project.color } as CSSProperties}
          >
            {/* Specialization Badge */}
            <div style={{ marginBottom: "12px" }}>
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  color: project.color,
                  backgroundColor: `${project.color}15`,
                  padding: "4px 10px",
                  borderRadius: "20px",
                }}
              >
                {project.specialization}
              </span>
            </div>

            {/* Project Title */}
            <h3
              style={{
                fontSize: "1.3rem",
                fontWeight: "bold",
                marginBottom: "12px",
                lineHeight: "1.4",
                color: "var(--heading-color)",
              }}
            >
              {project.title}
            </h3>

            {/* Description */}
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.95rem",
                lineHeight: "1.6",
                marginBottom: "20px",
                flexGrow: 1,
              }}
            >
              {project.desc}
            </p>

            {/* Technology Tags */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "6px",
                marginBottom: "24px",
              }}
            >
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--text-muted)",
                    backgroundColor: "var(--bg-color)",
                    padding: "3px 8px",
                    borderRadius: "4px",
                    border: `1px solid ${project.color}60`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Link Button */}
            <div>
              <Link href={project.link} className="project-cta-link">
                View Project Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

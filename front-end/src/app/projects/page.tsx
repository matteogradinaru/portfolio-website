import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Images, Network } from "lucide-react";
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
          Here is a selection of the projects I&apos;ve worked on. They cover
          everything from setting up enterprise routing tables and configuring
          secure wireless networks to building full-stack applications and
          working with IoT devices. Click on any card below to read the details
          or play around with the interactive topologies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project) => {
          const isInteractive = project.artifact === "Interactive Topology";
          return (
            <Link
              key={project.slug}
              href={project.link}
              className="project-card"
              style={{ "--project-accent": project.color } as CSSProperties}
            >
              <div className="project-card-meta">
                <span className="project-card-category">
                  {project.specialization}
                </span>
                <span className="project-card-artifact">
                  {isInteractive ? (
                    <Network
                      size={13}
                      aria-hidden="true"
                      className="project-card-artifact-icon"
                    />
                  ) : (
                    <Images
                      size={13}
                      aria-hidden="true"
                      className="project-card-artifact-icon"
                    />
                  )}
                  <span>{project.artifact}</span>
                </span>
              </div>

              <h2 className="project-card-title">{project.title}</h2>

              <p className="project-card-desc">{project.desc}</p>

              <div className="project-card-footer">
                <div className="project-card-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-card-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="project-card-arrow-wrap" aria-hidden="true">
                  <ArrowRight
                    size={16}
                    className="project-card-arrow project-card-arrow-primary"
                  />
                  <ArrowRight
                    size={16}
                    className="project-card-arrow project-card-arrow-secondary"
                  />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

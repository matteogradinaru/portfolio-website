import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected IT infrastructure, enterprise routing, wireless security, IoT DevOps, and full-stack software projects by Matteo Gradinaru.",
};

export default function Projects() {
  return (
    <section className="section">
      <div style={{ textAlign: "left", marginBottom: "40px" }}>
        <h1
          className="section-title"
          style={{
            fontSize: "2.5rem",
            marginBottom: "14px",
            color: "var(--heading-color)",
          }}
        >
          Projects
        </h1>
        <p
          className="prose-measure"
          style={{
            fontSize: "1.1rem",
            color: "var(--text-muted)",
            lineHeight: "1.65",
          }}
        >
          Selected networking, wireless, IoT/DevOps, and full-stack projects.
          Open any project to inspect its architecture, interactive topology, or
          UI.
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
            >
              <div className="project-card-meta">
                <span className="project-card-category">
                  {project.specialization}
                </span>
                <span
                  className={
                    isInteractive
                      ? "project-card-artifact project-card-artifact-interactive"
                      : "project-card-artifact"
                  }
                >
                  {project.artifact}
                </span>
              </div>

              <div className="project-card-title-row">
                <h2 className="project-card-title">{project.title}</h2>
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="project-card-arrow"
                />
              </div>

              <p className="project-card-desc">{project.desc}</p>

              <div className="project-card-tech">{project.tags.join(" · ")}</div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

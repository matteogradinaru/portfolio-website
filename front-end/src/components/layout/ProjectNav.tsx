import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

const PROJECTS = [
  {
    slug: "advanced-enterprise-routing",
    title: "Advanced Enterprise Routing & MPLS Backbone",
  },
  {
    slug: "secure-enterprise-wireless",
    title: "Secure Enterprise Wireless LAN (WLAN) Infrastructure",
  },
  {
    slug: "ku-leuven-event-registration",
    title: "KU Leuven Event Registration & Attendance Management System",
  },
  {
    slug: "autonomous-smart-firetruck",
    title: "Autonomous Smart Firetruck & Real-Time IoT Dashboard",
  },
] as const;

export function ProjectNav({ currentSlug }: { currentSlug: string }) {
  const index = PROJECTS.findIndex((p) => p.slug === currentSlug);
  if (index === -1) return null;

  const prev = index > 0 ? PROJECTS[index - 1] : null;
  const next = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null;

  return (
    <nav aria-label="Project navigation" className="project-nav">
      {prev ? (
        <Link href={`/projects/${prev.slug}`} className="project-nav-link">
          <ArrowLeft size={16} aria-hidden="true" className="shrink-0" />
          <span>
            <span className="project-nav-label">Previous</span>
            <span className="project-nav-title">{prev.title}</span>
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link
          href={`/projects/${next.slug}`}
          className="project-nav-link project-nav-link-next"
        >
          <span>
            <span className="project-nav-label">Next</span>
            <span className="project-nav-title">{next.title}</span>
          </span>
          <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
        </Link>
      )}
    </nav>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectNav } from "@/components/layout/ProjectNav";
import FiretruckExplorer from "@/components/ui/FiretruckExplorer";

export const metadata: Metadata = {
  title: "Autonomous Smart Firetruck & Real-Time IoT Dashboard",
  description:
    "Collaborative IoT and DevOps integration project connecting ESP32 telemetry sensors to containerized Next.js and Spring Boot services on OKD via GitHub Actions CI/CD.",
};

export default function AutonomousSmartFiretruck() {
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
        Autonomous Smart Firetruck &amp; Real-Time IoT Dashboard
      </h1>
      <p
        style={{
          color: "var(--node-orange)",
          fontWeight: "600",
          fontSize: "1rem",
          marginBottom: "15px",
        }}
      >
        IoT, Robotics &amp; Infrastructure Integration Project
      </p>

      <div
        className="prose-measure"
        style={{
          color: "var(--text-main)",
          fontSize: "1.05rem",
          lineHeight: "1.6",
          marginBottom: "30px",
        }}
      >
        <p style={{ marginBottom: "15px" }}>
          In this collaborative IoT project, our team of 5 students built an
          autonomous smart firetruck robot. The physical firetruck uses an ESP32
          microcontroller, flame sensors to detect fire direction, and a
          motor-pump system to extinguish target fires.
        </p>
        <p>
          As the Integration &amp; DevOps Engineer, I designed the system&apos;s
          infrastructure. I connected the hardware sensors to the backend by
          writing WebSocket STOMP clients, streaming live metrics (such as flame
          status and water tank levels) to the web dashboard. For deployment, I
          built automated CI/CD pipelines in GitHub Actions and deployed our
          containerized services across Staging and Production environments in
          OKD (OpenShift Kubernetes Distribution).
        </p>
      </div>

      <div style={{ margin: "40px 0" }}>
        <h2
          style={{
            fontSize: "1.5rem",
            marginBottom: "8px",
            color: "var(--heading-color)",
          }}
        >
          Deployment &amp; Pipeline Topology
        </h2>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.92rem",
            marginBottom: "12px",
          }}
        >
          Select any node to inspect CI/CD triggers, OKD manifests, and ESP32
          telemetry payloads.
        </p>
        <FiretruckExplorer />
      </div>

      <div
        style={{
          marginTop: "44px",
          borderTop: "1px solid var(--border-color)",
          paddingTop: "30px",
        }}
      >
        <h3 style={{ marginBottom: "22px", color: "var(--heading-color)" }}>
          Infrastructure &amp; Integration Details
        </h3>
        <ul className="highlights-grid">
          <li className="highlight-item">
            <strong className="highlight-title">
              Container Orchestration (OKD)
            </strong>
            <p className="highlight-desc">
              Configured namespaces, deployment pods with replicas, services,
              and route resources to route ingress traffic to the React and
              Spring Boot servers.
            </p>
          </li>
          <li className="highlight-item">
            <strong className="highlight-title">Automated CI/CD</strong>
            <p className="highlight-desc">
              Built multi-stage workflows in GitHub Actions to compile packages,
              trigger tests, build Docker containers, and issue commands to the
              cluster API.
            </p>
          </li>
          <li className="highlight-item">
            <strong className="highlight-title">WebSocket Telemetry</strong>
            <p className="highlight-desc">
              Wrote firmware WebSocket libraries on ESP32 to push telemetry
              payloads containing device IDs, water capacity percentages, and
              status alerts.
            </p>
          </li>
          <li className="highlight-item">
            <strong className="highlight-title">
              Reliability &amp; Fallbacks
            </strong>
            <p className="highlight-desc">
              Configured persistent heartbeats on the hardware client. If no
              signal is received by the broker within 30 seconds, it triggers an
              offline warning on the dashboard.
            </p>
          </li>
        </ul>
      </div>

      <ProjectNav currentSlug="autonomous-smart-firetruck" />
    </section>
  );
}

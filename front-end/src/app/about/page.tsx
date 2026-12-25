import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background and technical skills of Matteo Gradinaru in IT infrastructure, enterprise networking, wireless security, and software development.",
};

const LAB_TOOLING = [
  {
    label: "Virtualization & Labs",
    desc: "Proxmox VE (VMs & LXC containers) and GNS3 for multi-router service-provider and MPLS topologies.",
  },
  {
    label: "Networking & Security",
    desc: "Cisco IOS, Catalyst 9800-CL WLC, OPNsense firewalls, and FreeRADIUS for VLAN segmentation, 802.1X, and IPsec tunnels.",
  },
  {
    label: "Linux & DevOps",
    desc: "Daily Linux CLI workflows, Python automation, Docker, OKD / Kubernetes, and GitHub Actions CI/CD pipelines.",
  },
  {
    label: "Application Stack",
    desc: "Java / Spring Boot, Next.js, React, TypeScript, and PostgreSQL for full-stack tools and telemetry dashboards.",
  },
];

export default function About() {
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
        About Me
      </h1>

      <div
        className="prose-measure"
        style={{
          fontSize: "1.15rem",
          lineHeight: "1.7",
          color: "var(--text-main)",
        }}
      >
        <p style={{ marginBottom: "20px" }}>
          I have chosen IT-Infrastructure as my specialization. I have a deep
          passion for understanding how systems connect and how data is
          transferred securely. I particularly enjoy hands-on courses related to
          networking, where I get to construct and troubleshoot virtual and
          physical topologies.
        </p>

        <p style={{ marginBottom: "35px" }}>
          Alongside infrastructure engineering, my courses equip me with a
          strong foundation in modern software development. I have experience
          working with core developer technologies including:
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
        <div
          className="static-card"
          style={{
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 0,
          }}
        >
          <h2
            style={{
              fontSize: "1.15rem",
              marginBottom: "10px",
              color: "var(--heading-color)",
            }}
          >
            Infrastructure &amp; Networks
          </h2>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              fontSize: "0.95rem",
              color: "var(--text-muted)",
              lineHeight: "1.6",
            }}
          >
            <li>IS-IS Routing Protocol</li>
            <li>BGP (iBGP / eBGP) &amp; MPLS Backbone</li>
            <li>VLAN segmentation &amp; Trunking</li>
            <li>Enterprise Wireless LAN (Cisco WLC)</li>
            <li>RADIUS Authentication &amp; OPNsense Firewalls</li>
          </ul>
        </div>

        <div
          className="static-card"
          style={{
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 0,
          }}
        >
          <h2
            style={{
              fontSize: "1.15rem",
              marginBottom: "10px",
              color: "var(--heading-color)",
            }}
          >
            Software &amp; Development
          </h2>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              fontSize: "0.95rem",
              color: "var(--text-muted)",
              lineHeight: "1.6",
            }}
          >
            <li>Python Scripting &amp; Automation</li>
            <li>Java &amp; Spring Boot Framework</li>
            <li>Next.js, React &amp; TypeScript</li>
            <li>Data Management &amp; SQL Databases</li>
            <li>Git version control &amp; CI/CD Pipelines</li>
          </ul>
        </div>
      </div>

      <div>
        <h2
          style={{
            fontSize: "1.45rem",
            marginBottom: "8px",
            color: "var(--heading-color)",
          }}
        >
          Lab &amp; Tooling
        </h2>
        <p
          className="prose-measure"
          style={{
            fontSize: "0.98rem",
            color: "var(--text-muted)",
            marginBottom: "18px",
          }}
        >
          The tools and environments I reach for day-to-day when building lab
          topologies, configuring services, and shipping apps.
        </p>

        <div className="tooling-list">
          {LAB_TOOLING.map((item) => (
            <div key={item.label} className="tooling-row">
              <span className="tooling-label">{item.label}</span>
              <span className="tooling-desc">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

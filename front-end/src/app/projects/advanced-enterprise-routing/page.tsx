import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectNav } from "@/components/layout/ProjectNav";
import NetworkExplorer from "@/components/ui/NetworkExplorer";

export const metadata: Metadata = {
  title: "Advanced Enterprise Routing & MPLS Backbone",
  description:
    "A hands-on network engineering project simulating a service provider backbone and enterprise network in GNS3 with IS-IS, iBGP/eBGP, MPLS L3VPN, VRF-Lite, and IPsec.",
};

export default function AdvancedEnterpriseRouting() {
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
        Advanced Enterprise Routing &amp; MPLS Backbone
      </h1>
      <p
        style={{
          color: "var(--node-blue)",
          fontWeight: "600",
          fontSize: "1rem",
          marginBottom: "15px",
        }}
      >
        Advanced Networking &amp; Security Specialization Project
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
          This project simulates a service provider core and multi-tenant
          enterprise network environment in GNS3. The infrastructure was built
          in two main phases: IS-IS routing for the internal gateways, and an
          MPLS backbone for customer separation.
        </p>
        <p>
          I configured IS-IS (Level 1/2) routing with wide metrics, established
          internal and external BGP peerings (iBGP/eBGP), and achieved client
          isolation through VRF-Lite. Finally, I layered an MPLS L3VPN tunnel
          over the backbone using LDP and MP-BGP, securing it via a site-to-site
          IPsec tunnel (using IKEv2 encryption) directly between the customer
          edge (CE) routers.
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
          Network Topology
        </h2>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.92rem",
            marginBottom: "12px",
          }}
        >
          Filter by protocol or select a router to inspect interfaces and
          configuration. Ctrl + scroll to zoom.
        </p>
        <NetworkExplorer />
      </div>

      <div
        style={{
          marginTop: "44px",
          borderTop: "1px solid var(--border-color)",
          paddingTop: "30px",
        }}
      >
        <h3 style={{ marginBottom: "22px", color: "var(--heading-color)" }}>
          Technical Highlights &amp; Skills
        </h3>
        <ul className="highlights-grid">
          <li className="highlight-item">
            <strong className="highlight-title">IGP Core (IS-IS)</strong>
            <p className="highlight-desc">
              Configured IS-IS L1/L2 routing with loopback interfaces as Net
              Entities and adjusted metrics for path preference.
            </p>
          </li>
          <li className="highlight-item">
            <strong className="highlight-title">MPLS / LDP</strong>
            <p className="highlight-desc">
              Activated Label Distribution Protocol (LDP) across the backbone,
              mapping loopbacks for label propagation.
            </p>
          </li>
          <li className="highlight-item">
            <strong className="highlight-title">MP-BGP &amp; VPNv4</strong>
            <p className="highlight-desc">
              Peer-to-peer BGP sessions for exchanging VPNv4 routes with target
              communities (Route Distinguishers &amp; Route Targets).
            </p>
          </li>
          <li className="highlight-item">
            <strong className="highlight-title">
              CE-to-CE Security (IPsec)
            </strong>
            <p className="highlight-desc">
              Created a secure virtual tunnel over the untrusted carrier,
              utilizing IKEv2 profiles and strong cryptographic proposals.
            </p>
          </li>
        </ul>
      </div>

      <ProjectNav currentSlug="advanced-enterprise-routing" />
    </section>
  );
}

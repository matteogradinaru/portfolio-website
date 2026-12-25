import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectNav } from "@/components/layout/ProjectNav";
import WirelessExplorer from "@/components/ui/WirelessExplorer";

export const metadata: Metadata = {
  title: "Secure Enterprise Wireless LAN (WLAN) Infrastructure",
  description:
    "Implementation of a secure, segmented enterprise WLAN on Proxmox VE with a Cisco Catalyst 9800-CL WLC, FreeRADIUS 802.1X, and OPNsense firewall routing.",
};

export default function SecureEnterpriseWireless() {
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
        Secure Enterprise Wireless LAN (WLAN) Infrastructure
      </h1>
      <p
        style={{
          color: "var(--node-blue)",
          fontWeight: "600",
          fontSize: "1rem",
          marginBottom: "15px",
        }}
      >
        Wireless Communication Specialization Project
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
          This project involved implementing a production-grade, secure,
          segmented wireless LAN infrastructure. The core network was
          containerized and virtualized inside a Proxmox VE environment, bridged
          to a physical managed switch and a hardware Cisco Catalyst Access
          Point.
        </p>
        <p>
          I deployed a virtual Cisco Catalyst 9800-CL Wireless Controller (WLC)
          to coordinate AP radios. The infrastructure hosts three separate SSIDs
          (Corporate, Guest, IoT) mapped to different VLANs. Security measures
          include WPA2-Enterprise (802.1X EAP-PEAP) authentication against a
          custom FreeRADIUS server, a localized Web Captive Portal (LWA) for
          guest visitors, and strict inter-VLAN firewall rules inside an
          OPNsense router.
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
          Wireless Topology
        </h2>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.92rem",
            marginBottom: "12px",
          }}
        >
          Filter by layer or select a device to inspect VLANs, CAPWAP, 802.1X,
          and firewall configuration.
        </p>
        <WirelessExplorer />
      </div>

      <div
        style={{
          marginTop: "44px",
          borderTop: "1px solid var(--border-color)",
          paddingTop: "30px",
        }}
      >
        <h3 style={{ marginBottom: "22px", color: "var(--heading-color)" }}>
          Key Implementation Details
        </h3>
        <ul className="highlights-grid">
          <li className="highlight-item">
            <strong className="highlight-title">
              Cisco Catalyst WLC (9800-CL)
            </strong>
            <p className="highlight-desc">
              Configured profile policies, RF tags, and AP join profiles using
              DHCP Option 43 overrides for CAPWAP discovery.
            </p>
          </li>
          <li className="highlight-item">
            <strong className="highlight-title">FreeRADIUS (802.1X)</strong>
            <p className="highlight-desc">
              Deployed FreeRADIUS inside a Linux LXC container, configuring
              clients and authentication profiles for EAP security protocols.
            </p>
          </li>
          <li className="highlight-item">
            <strong className="highlight-title">Firewall &amp; Gateways</strong>
            <p className="highlight-desc">
              Managed inter-VLAN blocking policies in OPNsense to prevent IoT or
              Guest clients from pinging or reaching management networks.
            </p>
          </li>
          <li className="highlight-item">
            <strong className="highlight-title">Physical VLAN trunking</strong>
            <p className="highlight-desc">
              Configured Cisco Switch interfaces with trunk encapsulation,
              matching native VLAN commands on uplink interfaces.
            </p>
          </li>
        </ul>
      </div>

      <ProjectNav currentSlug="secure-enterprise-wireless" />
    </section>
  );
}

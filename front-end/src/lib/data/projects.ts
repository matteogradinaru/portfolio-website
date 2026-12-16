export interface ProjectMeta {
  slug: string;
  title: string;
  specialization: string;
  desc: string;
  tags: string[];
  color: string;
  link: string;
}

export const PROJECTS: ProjectMeta[] = [
  {
    slug: "advanced-enterprise-routing",
    title: "Advanced Enterprise Routing & MPLS Backbone",
    specialization: "Advanced Networking & Security",
    desc: "A hands-on network engineering project simulating a service provider backbone and enterprise network in GNS3. Integrates IS-IS core routing, BGP peerings, VRF isolation, and secure site-to-site IPsec tunnels.",
    tags: ["GNS3", "IS-IS", "iBGP/eBGP", "MPLS", "VRF-Lite", "IPsec (IKEv2)"],
    color: "#0070f3",
    link: "/projects/advanced-enterprise-routing",
  },
  {
    slug: "secure-enterprise-wireless",
    title: "Secure Enterprise Wireless LAN (WLAN) Infrastructure",
    specialization: "Wireless Communication",
    desc: "Implementation of a secure, segmented wireless network running on virtualized Proxmox infrastructure. Integrates a physical Cisco AP, a virtual Cisco Catalyst WLC, FreeRADIUS 802.1X, and OPNsense firewall routing.",
    tags: [
      "Proxmox VE",
      "Cisco WLC",
      "FreeRADIUS",
      "OPNsense",
      "VLANs",
      "WPA2-Enterprise",
    ],
    color: "#2979ff",
    link: "/projects/secure-enterprise-wireless",
  },
  {
    slug: "ku-leuven-event-registration",
    title: "KU Leuven Event Registration & Attendance Management System",
    specialization: "Software Development",
    desc: "A full-stack agile web application built for KU Leuven event coordinators. Features a chatbot-style registration flow, automated secure QR emails, and a live web check-in console with sound-alert scanner feedback.",
    tags: [
      "Spring Boot",
      "Java 21",
      "Next.js",
      "React 19",
      "ZXing QR",
      "Agile/Scrum",
    ],
    color: "#a07cf8",
    link: "/projects/ku-leuven-event-registration",
  },
  {
    slug: "autonomous-smart-firetruck",
    title: "Autonomous Smart Firetruck & Real-Time IoT Dashboard",
    specialization: "IoT & DevOps Infrastructure",
    desc: "A collaborative robotics and systems integration project. Connects ESP32 telemetry sensors to containerized Next.js/Spring Boot servers deployed on OKD (OpenShift Distribution) via GitHub Actions CI/CD pipelines.",
    tags: [
      "ESP32",
      "WebSockets (STOMP)",
      "GitHub Actions",
      "OKD / Kubernetes",
      "Docker",
      "Flyway",
    ],
    color: "#ffab40",
    link: "/projects/autonomous-smart-firetruck",
  },
];

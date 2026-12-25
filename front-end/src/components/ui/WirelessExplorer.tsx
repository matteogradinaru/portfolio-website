"use client";

import { useState } from "react";
import TopologyExplorerShell from "@/components/ui/TopologyExplorerShell";
import {
  wirelessDevices,
  wirelessLinks,
  getLinkLabelCoords,
  WirelessFilter,
  WirelessDevice,
} from "@/lib/data/wirelessTopology";

const WIRELESS_FILTERS: { id: WirelessFilter; label: string }[] = [
  { id: "ALL", label: "All Layers" },
  { id: "INFRASTRUCTURE", label: "Infrastructure" },
  { id: "VLANS", label: "VLANs & Trunks" },
  { id: "CAPWAP", label: "CAPWAP Tunnels" },
  { id: "802.1X", label: "802.1X Auth" },
  { id: "PORTAL", label: "Guest Captive Portal" },
];

export default function WirelessExplorer() {
  const [activeFilter, setActiveFilter] = useState<WirelessFilter>("ALL");
  const [selectedDevice, setSelectedDevice] = useState<WirelessDevice | null>(
    null,
  );

  const getOpacity = (type: "device" | "link" | "other", id: string) => {
    if (activeFilter === "ALL") return 1;
    if (type === "device") {
      const dev = wirelessDevices.find((d) => d.id === id);
      return dev?.filters.includes(activeFilter) ? 1 : 0.15;
    }
    if (type === "link") {
      const lnk = wirelessLinks.find((l) => l.id === id);
      return lnk?.filters.includes(activeFilter) ? 1 : 0.08;
    }
    if (type === "other") {
      const otherFilters: Record<string, WirelessFilter[]> = {
        vmbr0: ["INFRASTRUCTURE", "VLANS"],
        vmbr1: ["INFRASTRUCTURE", "CAPWAP", "802.1X", "PORTAL"],
        vtnet0: ["INFRASTRUCTURE", "VLANS"],
        vtnet1: ["INFRASTRUCTURE", "VLANS", "PORTAL"],
        opt1: ["INFRASTRUCTURE", "VLANS", "PORTAL"],
        vlan_gateways: ["INFRASTRUCTURE", "VLANS"],
        ge1: ["INFRASTRUCTURE", "CAPWAP"],
        wlc_engine: ["INFRASTRUCTURE", "CAPWAP", "802.1X", "PORTAL"],
        eth0: ["INFRASTRUCTURE", "802.1X"],
        radius_engine: ["INFRASTRUCTURE", "802.1X", "PORTAL"],
      };
      const filters = otherFilters[id] || ["INFRASTRUCTURE"];
      return filters.includes(activeFilter) ? 1 : 0.12;
    }
    return 1;
  };

  const selectDevice = (device: WirelessDevice) => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-label": `Inspect ${device.name}`,
    onClick: (e: React.MouseEvent<SVGGElement>) => {
      e.stopPropagation();
      setSelectedDevice(device);
    },
    onKeyDown: (e: React.KeyboardEvent<SVGGElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        setSelectedDevice(device);
      }
    },
    className: "topology-node",
  });

  const blueprintBackdrop = (
    <>
      <defs>
        <pattern
          id="wireless-blueprint-grid"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.5" fill="var(--blueprint-dot)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#wireless-blueprint-grid)" />
    </>
  );

  const inspectorContent = selectedDevice ? (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <p
        style={{
          margin: 0,
          color: "var(--text-main)",
          fontSize: "0.86rem",
          lineHeight: "1.55",
        }}
      >
        {selectedDevice.desc}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "18px",
        }}
      >
        <div>
          <h4
            style={{
              margin: "0 0 8px 0",
              fontSize: "0.72rem",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.04em",
            }}
          >
            Interfaces &amp; IPs
          </h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {selectedDevice.interfaces.map((inf, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: "var(--bg-color)",
                  border: "1px solid var(--border-color)",
                  padding: "8px 10px",
                  borderRadius: "6px",
                  fontSize: "0.82rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "8px",
                    flexWrap: "wrap",
                    fontWeight: 600,
                    marginBottom: "2px",
                  }}
                >
                  <span style={{ color: "var(--text-main)" }}>{inf.name}</span>
                  <span
                    style={{
                      color: selectedDevice.color,
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.78rem",
                    }}
                  >
                    {inf.ip}
                  </span>
                </div>
                <div
                  style={{ color: "var(--text-muted)", fontSize: "0.76rem" }}
                >
                  {inf.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4
            style={{
              margin: "0 0 8px 0",
              fontSize: "0.72rem",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.04em",
            }}
          >
            Parameters &amp; Configurations
          </h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {selectedDevice.config.map((conf, i) => (
              <div
                key={i}
                style={{
                  padding: "7px 10px",
                  borderLeft: `2px solid ${selectedDevice.color}`,
                  backgroundColor: "var(--bg-color)",
                  borderRadius: "0 4px 4px 0",
                  fontSize: "0.82rem",
                  color: "var(--text-main)",
                }}
              >
                {conf}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  ) : undefined;

  return (
    <TopologyExplorerShell
      title="Wireless Infrastructure Topology"
      filters={WIRELESS_FILTERS}
      activeFilter={activeFilter}
      onFilterChange={(id) => {
        setActiveFilter(id as WirelessFilter);
        setSelectedDevice(null);
      }}
      viewBox="0 0 1600 1300"
      transformOrigin="800px 650px"
      canvasHeight={660}
      panZoomOptions={{ minScale: 0.3, maxScale: 2.5, zoomFactor: 0.05 }}
      svgBackdrop={blueprintBackdrop}
      hasSelection={selectedDevice !== null}
      inspectorTitle={
        selectedDevice ? `${selectedDevice.name} Details` : undefined
      }
      inspectorAccent={selectedDevice?.color}
      inspectorTags={selectedDevice?.filters}
      inspectorContent={inspectorContent}
      emptyHint="Select any device in the topology map above to inspect its interface parameters, subnets, and configuration."
      onClearSelection={() => setSelectedDevice(null)}
    >
      {/* Proxmox Host Enclosure */}
      <rect
        x="20"
        y="355"
        width="1239"
        height="903"
        rx="12"
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="2.5"
        strokeDasharray="6,6"
        style={{
          opacity: getOpacity("other", "vmbr0") === 1 ? 0.5 : 0.15,
          transition: "opacity 0.2s",
        }}
      />
      <text
        x="639.5"
        y="376"
        fill="var(--text-main)"
        textAnchor="middle"
        style={{
          fontSize: "16px",
          fontWeight: 700,
          letterSpacing: "1px",
          opacity: getOpacity("other", "vmbr0") === 1 ? 0.9 : 0.25,
          transition: "opacity 0.2s",
        }}
      >
        PROXMOX VE HYPERVISOR (HOST MACHINE)
      </text>

      {/* vmbr1 Bridge inside Proxmox */}
      <g
        style={{
          opacity: getOpacity("other", "vmbr1"),
          transition: "opacity 0.2s",
        }}
      >
        <rect
          x="518"
          y="380"
          width="237"
          height="78"
          rx="6"
          fill="var(--card-bg)"
          stroke="var(--text-muted)"
          strokeWidth="2"
        />
        <text
          x="636.5"
          y="424"
          textAnchor="middle"
          fill="var(--text-main)"
          fontSize="15"
          fontWeight="bold"
        >
          vmbr1 Bridge
        </text>
      </g>

      {/* vmbr0 Bridge inside Proxmox */}
      <g
        style={{
          opacity: getOpacity("other", "vmbr0"),
          transition: "opacity 0.2s",
        }}
      >
        <rect
          x="955"
          y="593"
          width="251"
          height="78"
          rx="6"
          fill="var(--card-bg)"
          stroke="var(--text-muted)"
          strokeWidth="2"
        />
        <text
          x="1080.5"
          y="637"
          textAnchor="middle"
          fill="var(--text-main)"
          fontSize="15"
          fontWeight="bold"
        >
          vmbr0 Bridge
        </text>
      </g>

      {/* WLC VM Box */}
      <g
        {...selectDevice(wirelessDevices[4])}
        style={{
          cursor: "pointer",
          opacity: getOpacity("device", "wlc"),
          transition: "opacity 0.2s",
        }}
      >
        <rect
          x="66"
          y="556"
          width="329"
          height="391"
          rx="8"
          fill="var(--card-bg)"
          stroke={
            selectedDevice?.id === "wlc"
              ? "var(--heading-color)"
              : "var(--node-blue)"
          }
          strokeWidth={selectedDevice?.id === "wlc" ? 3.5 : 2.5}
        />
        <text
          x="230.5"
          y="586"
          textAnchor="middle"
          fill="var(--text-main)"
          fontSize="16"
          fontWeight="bold"
        >
          Cisco 9800-CL WLC VM
        </text>

        <g
          style={{
            opacity: getOpacity("other", "ge1"),
            transition: "opacity 0.2s",
          }}
        >
          <rect
            x="179"
            y="605"
            width="180"
            height="54"
            rx="4"
            fill="var(--bg-color)"
            stroke="var(--node-blue)"
            strokeWidth="1.5"
          />
          <text
            x="269"
            y="637"
            textAnchor="middle"
            fill="var(--text-main)"
            fontSize="13.5"
            fontWeight="bold"
          >
            GigabitEthernet1
          </text>
        </g>

        <g
          style={{
            opacity: getOpacity("other", "wlc_engine"),
            transition: "opacity 0.2s",
          }}
        >
          <circle
            cx="207"
            cy="840"
            r="70"
            fill="var(--bg-color)"
            stroke="var(--node-blue)"
            strokeWidth="1.5"
          />
          <text
            x="207"
            y="845"
            textAnchor="middle"
            fill="var(--text-main)"
            fontSize="14"
            fontWeight="bold"
          >
            WLC Routing
          </text>
        </g>
      </g>

      {/* FreeRADIUS LXC Container Box */}
      <g
        {...selectDevice(wirelessDevices[5])}
        style={{
          cursor: "pointer",
          opacity: getOpacity("device", "radius"),
          transition: "opacity 0.2s",
        }}
      >
        <rect
          x="414"
          y="733"
          width="321"
          height="500"
          rx="8"
          fill="var(--card-bg)"
          stroke={
            selectedDevice?.id === "radius"
              ? "var(--heading-color)"
              : "var(--node-teal)"
          }
          strokeWidth={selectedDevice?.id === "radius" ? 3.5 : 2.5}
        />
        <text
          x="574.5"
          y="763"
          textAnchor="middle"
          fill="var(--text-main)"
          fontSize="16"
          fontWeight="bold"
        >
          FreeRADIUS LXC
        </text>

        <g
          style={{
            opacity: getOpacity("other", "eth0"),
            transition: "opacity 0.2s",
          }}
        >
          <rect
            x="590"
            y="813"
            width="91"
            height="54"
            rx="4"
            fill="var(--bg-color)"
            stroke="var(--node-teal)"
            strokeWidth="1.5"
          />
          <text
            x="635.5"
            y="845"
            textAnchor="middle"
            fill="var(--text-main)"
            fontSize="14"
            fontWeight="bold"
          >
            eth0
          </text>
        </g>

        <g
          style={{
            opacity: getOpacity("other", "radius_engine"),
            transition: "opacity 0.2s",
          }}
        >
          <circle
            cx="595.5"
            cy="1127.5"
            r="70"
            fill="var(--bg-color)"
            stroke="var(--node-teal)"
            strokeWidth="1.5"
          />
          <text
            x="595.5"
            y="1132"
            textAnchor="middle"
            fill="var(--text-main)"
            fontSize="14"
            fontWeight="bold"
          >
            FreeRADIUS
          </text>
        </g>
      </g>

      {/* OPNsense VM Box */}
      <g
        {...selectDevice(wirelessDevices[6])}
        style={{
          cursor: "pointer",
          opacity: getOpacity("device", "opnsense"),
          transition: "opacity 0.2s",
        }}
      >
        <rect
          x="756"
          y="733"
          width="475"
          height="500"
          rx="8"
          fill="var(--card-bg)"
          stroke={
            selectedDevice?.id === "opnsense"
              ? "var(--heading-color)"
              : "var(--node-red)"
          }
          strokeWidth={selectedDevice?.id === "opnsense" ? 3.5 : 2.5}
        />
        <text
          x="993.5"
          y="763"
          textAnchor="middle"
          fill="var(--text-main)"
          fontSize="16"
          fontWeight="bold"
        >
          OPNsense VM
        </text>

        <g
          style={{
            opacity: getOpacity("other", "vtnet0"),
            transition: "opacity 0.2s",
          }}
        >
          <rect
            x="1002"
            y="813"
            width="158"
            height="54"
            rx="4"
            fill="var(--bg-color)"
            stroke="var(--node-red)"
            strokeWidth="1.5"
          />
          <text
            x="1081"
            y="845"
            textAnchor="middle"
            fill="var(--text-main)"
            fontSize="13.5"
            fontWeight="bold"
          >
            vtnet0 / NIC 1
          </text>
        </g>

        <g
          style={{
            opacity: getOpacity("other", "vtnet1"),
            transition: "opacity 0.2s",
          }}
        >
          <rect
            x="791"
            y="813"
            width="158"
            height="54"
            rx="4"
            fill="var(--bg-color)"
            stroke="var(--node-red)"
            strokeWidth="1.5"
          />
          <text
            x="870"
            y="845"
            textAnchor="middle"
            fill="var(--text-main)"
            fontSize="13.5"
            fontWeight="bold"
          >
            vtnet1 / NIC 2
          </text>
        </g>

        <g
          style={{
            opacity: getOpacity("other", "opt1"),
            transition: "opacity 0.2s",
          }}
        >
          <circle
            cx="889.5"
            cy="1126.5"
            r="48"
            fill="var(--bg-color)"
            stroke="var(--node-red)"
            strokeWidth="1.5"
          />
          <text
            x="889.5"
            y="1131"
            textAnchor="middle"
            fill="var(--text-main)"
            fontSize="12.5"
            fontWeight="bold"
          >
            OPT1 Bridge
          </text>
        </g>

        <g
          style={{
            opacity: getOpacity("other", "vlan_gateways"),
            transition: "opacity 0.2s",
          }}
        >
          <rect
            x="1020"
            y="1096"
            width="175"
            height="63"
            rx="4"
            fill="var(--bg-color)"
            stroke="var(--node-red)"
            strokeWidth="1.5"
          />
          <text
            x="1107.5"
            y="1132"
            textAnchor="middle"
            fill="var(--text-main)"
            fontSize="13"
            fontWeight="bold"
          >
            VLAN 100, 200, 300
          </text>
        </g>
      </g>

      {/* Connections */}
      {wirelessLinks.map((link) => {
        const opacity = getOpacity("link", link.id);
        const active = opacity === 1;

        return (
          <g
            key={link.id}
            style={{
              opacity,
              transition: "opacity 0.2s",
            }}
          >
            <path
              d={link.pathData}
              stroke={link.color || "var(--text-main)"}
              strokeWidth={active ? "3.5" : "2"}
              fill="none"
              strokeDasharray={link.dashed ? "6,6" : "none"}
            />
            {link.label && active && (
              <text
                x={getLinkLabelCoords(link.id).x}
                y={getLinkLabelCoords(link.id).y}
                fill={link.color || "var(--text-main)"}
                textAnchor={
                  link.id === "client-ap" ||
                  link.id === "switch-cyberswitch" ||
                  link.id === "vtnet0-vlan_gateways"
                    ? "start"
                    : link.id === "ap-wlc_engine" ||
                        link.id === "wlc_engine-radius_engine"
                      ? "end"
                      : "middle"
                }
                style={{ fontSize: "15.5px", fontWeight: 700 }}
              >
                {link.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Client Device Node */}
      <g
        {...selectDevice(wirelessDevices[0])}
        style={{
          cursor: "pointer",
          opacity: getOpacity("device", "client"),
          transition: "opacity 0.2s",
        }}
      >
        <circle
          cx="781.5"
          cy="74.5"
          r="54.5"
          fill="var(--card-bg)"
          stroke={
            selectedDevice?.id === "client"
              ? "var(--heading-color)"
              : "var(--node-purple)"
          }
          strokeWidth={selectedDevice?.id === "client" ? 3.5 : 2.5}
        />
        <text
          x="781.5"
          y="79"
          textAnchor="middle"
          fill="var(--text-main)"
          fontSize="13.5"
          fontWeight="bold"
        >
          Client Device
        </text>
      </g>

      {/* Cisco Access Point Node */}
      <g
        {...selectDevice(wirelessDevices[1])}
        style={{
          cursor: "pointer",
          opacity: getOpacity("device", "ap"),
          transition: "opacity 0.2s",
        }}
      >
        <rect
          x="684"
          y="203"
          width="196"
          height="54"
          rx="6"
          fill="var(--card-bg)"
          stroke={
            selectedDevice?.id === "ap"
              ? "var(--heading-color)"
              : "var(--node-cyan)"
          }
          strokeWidth={selectedDevice?.id === "ap" ? 3.5 : 2.5}
        />
        <text
          x="782"
          y="235"
          textAnchor="middle"
          fill="var(--text-main)"
          fontSize="15"
          fontWeight="bold"
        >
          Cisco AP
        </text>
      </g>

      {/* Physical Switch Node */}
      <g
        {...selectDevice(wirelessDevices[2])}
        style={{
          cursor: "pointer",
          opacity: getOpacity("device", "switch"),
          transition: "opacity 0.2s",
        }}
      >
        <rect
          x="1303"
          y="392"
          width="242"
          height="54"
          rx="6"
          fill="var(--card-bg)"
          stroke={
            selectedDevice?.id === "switch"
              ? "var(--heading-color)"
              : "var(--node-sky)"
          }
          strokeWidth={selectedDevice?.id === "switch" ? 3.5 : 2.5}
        />
        <text
          x="1424"
          y="424"
          textAnchor="middle"
          fill="var(--text-main)"
          fontSize="15"
          fontWeight="bold"
        >
          Managed Switch
        </text>
      </g>

      {/* Cyberswitch Node */}
      <g
        {...selectDevice(wirelessDevices[3])}
        style={{
          cursor: "pointer",
          opacity: getOpacity("device", "cyberswitch"),
          transition: "opacity 0.2s",
        }}
      >
        <rect
          x="1294"
          y="581"
          width="260"
          height="102"
          rx="6"
          fill="var(--card-bg)"
          stroke={
            selectedDevice?.id === "cyberswitch"
              ? "var(--heading-color)"
              : "var(--node-orange)"
          }
          strokeWidth={selectedDevice?.id === "cyberswitch" ? 3.5 : 2.5}
        />
        <text
          x="1424"
          y="622"
          textAnchor="middle"
          fill="var(--text-main)"
          fontSize="15.5"
          fontWeight="bold"
        >
          Cyberswitch
        </text>
        <text
          x="1424"
          y="645"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="12.5"
        >
          Instructor Gateway / Internet
        </text>
      </g>
    </TopologyExplorerShell>
  );
}

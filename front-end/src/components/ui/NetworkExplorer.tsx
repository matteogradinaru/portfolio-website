"use client";

import { useState } from "react";
import TopologyExplorerShell from "@/components/ui/TopologyExplorerShell";
import {
  lab1to6Data,
  lab7to9Data,
  Protocol,
  DeviceInfo,
} from "@/lib/data/networkTopology";

export default function NetworkExplorer() {
  const [selectedLab, setSelectedLab] = useState<"1-6" | "7-9">("1-6");
  const [selectedDevice, setSelectedDevice] = useState<DeviceInfo | null>(null);
  const [activeProtocol, setActiveProtocol] = useState<Protocol>("ALL");

  const currentData = selectedLab === "1-6" ? lab1to6Data : lab7to9Data;

  const getDevicePos = (id: string) => {
    const d = currentData.devices.find((dev) => dev.id === id);
    return d ? { x: d.x, y: d.y } : { x: 0, y: 0 };
  };

  const isProtocolActive = (
    protocols: Protocol[],
    from?: string,
    to?: string,
  ) => {
    if (activeProtocol === "ALL") {
      if (
        selectedLab === "7-9" &&
        protocols.includes("VPNv4") &&
        from === "pe1" &&
        to === "pe2"
      ) {
        return false;
      }
      return true;
    }
    return protocols.includes(activeProtocol);
  };

  const switchLab = (lab: "1-6" | "7-9") => {
    setSelectedLab(lab);
    setSelectedDevice(null);
    setActiveProtocol("ALL");
  };

  const labTabs = (
    <div className="topology-tabs" role="tablist" aria-label="Topology lab">
      <button
        type="button"
        role="tab"
        aria-selected={selectedLab === "1-6"}
        onClick={() => switchLab("1-6")}
        className={
          selectedLab === "1-6"
            ? "topology-tab topology-tab-active"
            : "topology-tab"
        }
      >
        Enterprise Architecture
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={selectedLab === "7-9"}
        onClick={() => switchLab("7-9")}
        className={
          selectedLab === "7-9"
            ? "topology-tab topology-tab-active"
            : "topology-tab"
        }
      >
        MPLS L3VPN
      </button>
    </div>
  );

  const ldpNotice =
    selectedLab === "7-9" &&
    (activeProtocol === "IS-IS" || activeProtocol === "MPLS/LDP") ? (
      <>
        <strong>Note:</strong> LDP builds label bindings over the routing table
        established by the IS-IS IGP. Because both protocols share the backbone
        interfaces (PE1 &harr; P1 &harr; PE2), their active topologies are
        identical.
      </>
    ) : undefined;

  const l3vpnLegend =
    selectedLab === "7-9" ? (
      <>
        <span style={{ color: "var(--node-purple)", fontWeight: 600 }}>
          Tunnel0 source
        </span>{" "}
        = local loopback (via L3VPN) &middot;{" "}
        <span style={{ color: "var(--node-purple)", fontWeight: 600 }}>
          destination
        </span>{" "}
        = remote loopback &middot; L3VPN provides{" "}
        <span style={{ color: "var(--node-cyan)", fontWeight: 600 }}>
          reachability
        </span>{" "}
        &middot; IPsec provides{" "}
        <span style={{ color: "var(--node-red)", fontWeight: 600 }}>
          encryption
        </span>
      </>
    ) : undefined;

  const inspectorContent = selectedDevice ? (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "18px",
      }}
    >
      <div>
        <h4
          style={{
            color: "var(--text-muted)",
            marginBottom: "8px",
            fontSize: "0.72rem",
            textTransform: "uppercase",
            letterSpacing: "0.04em",
          }}
        >
          Interfaces
        </h4>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {selectedDevice.interfaces.map((intf, i) => (
            <div
              key={i}
              style={{
                backgroundColor: "var(--bg-color)",
                padding: "8px 10px",
                borderRadius: "6px",
                fontSize: "0.84rem",
                border: "1px solid var(--border-color)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "8px",
                  flexWrap: "wrap",
                }}
              >
                <span style={{ fontWeight: 600 }}>{intf.name}</span>
                <span
                  style={{
                    color: "var(--node-cyan)",
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.8rem",
                  }}
                >
                  {intf.ip}
                </span>
              </div>
              <div
                style={{
                  fontSize: "0.76rem",
                  color: "var(--text-muted)",
                  marginTop: "3px",
                }}
              >
                {intf.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4
          style={{
            color: "var(--text-muted)",
            marginBottom: "8px",
            fontSize: "0.72rem",
            textTransform: "uppercase",
            letterSpacing: "0.04em",
          }}
        >
          Global Settings
        </h4>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {selectedDevice.config.map((c, i) => (
            <div
              key={i}
              style={{
                fontSize: "0.84rem",
                padding: "5px 10px",
                borderLeft: "2px solid var(--border-strong)",
                color: "var(--text-main)",
              }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  ) : undefined;

  return (
    <TopologyExplorerShell
      title={
        selectedLab === "1-6" ? "Enterprise Architecture" : "MPLS L3VPN"
      }
      headerLeft={labTabs}
      filters={currentData.availableProtocols.map((p) => ({
        id: p,
        label: p,
      }))}
      activeFilter={activeProtocol}
      onFilterChange={(id) => setActiveProtocol(id as Protocol)}
      notice={ldpNotice}
      legend={l3vpnLegend}
      viewBox="0 0 1000 500"
      transformOrigin="500px 250px"
      canvasHeight={500}
      panZoomOptions={{ minScale: 0.5, maxScale: 2.5, zoomFactor: 0.05 }}
      hasSelection={selectedDevice !== null}
      inspectorTitle={
        selectedDevice ? `${selectedDevice.name} Configuration` : undefined
      }
      inspectorAccent={selectedDevice?.color || "var(--node-cyan)"}
      inspectorTags={selectedDevice?.protocols}
      inspectorContent={inspectorContent}
      emptyHint="Select a router or filter by protocol above to inspect interfaces and configuration."
      onClearSelection={() => setSelectedDevice(null)}
      resetSignal={selectedLab}
    >
      {selectedLab === "7-9" && (
        <>
          {/* MPLS Backbone Border Box */}
          <rect
            x="195"
            y="130"
            width="610"
            height="210"
            rx="8"
            fill="none"
            stroke="var(--node-cyan)"
            strokeWidth="1.5"
            strokeDasharray="6,6"
            style={{
              opacity:
                activeProtocol === "ALL" ||
                activeProtocol === "IS-IS" ||
                activeProtocol === "MPLS/LDP" ||
                activeProtocol === "VPNv4"
                  ? 0.65
                  : 0.15,
              transition: "opacity 0.2s",
            }}
          />
          <text
            x="500"
            y="152"
            fill="var(--node-cyan)"
            textAnchor="middle"
            style={{
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "1px",
              opacity:
                activeProtocol === "ALL" ||
                activeProtocol === "IS-IS" ||
                activeProtocol === "MPLS/LDP" ||
                activeProtocol === "VPNv4"
                  ? 0.9
                  : 0.2,
              transition: "opacity 0.2s",
            }}
          >
            MPLS BACKBONE
          </text>

          {/* VRF CLIENT-A Box PE1 */}
          <rect
            x="210"
            y="180"
            width="180"
            height="140"
            rx="6"
            fill="none"
            stroke="var(--node-purple)"
            strokeWidth="1.5"
            strokeDasharray="4,4"
            style={{
              opacity:
                activeProtocol === "ALL" ||
                activeProtocol === "VRF" ||
                activeProtocol === "VPNv4" ||
                activeProtocol === "IPsec"
                  ? 0.65
                  : 0.15,
              transition: "opacity 0.2s",
            }}
          />
          <text
            x="300"
            y="198"
            fill="var(--node-purple)"
            textAnchor="middle"
            style={{
              fontSize: "11.5px",
              fontWeight: 700,
              opacity:
                activeProtocol === "ALL" ||
                activeProtocol === "VRF" ||
                activeProtocol === "VPNv4" ||
                activeProtocol === "IPsec"
                  ? 0.9
                  : 0.2,
              transition: "opacity 0.2s",
            }}
          >
            VRF CLIENT-A
          </text>

          {/* VRF CLIENT-A Box PE2 */}
          <rect
            x="610"
            y="180"
            width="180"
            height="140"
            rx="6"
            fill="none"
            stroke="var(--node-purple)"
            strokeWidth="1.5"
            strokeDasharray="4,4"
            style={{
              opacity:
                activeProtocol === "ALL" ||
                activeProtocol === "VRF" ||
                activeProtocol === "VPNv4" ||
                activeProtocol === "IPsec"
                  ? 0.65
                  : 0.15,
              transition: "opacity 0.2s",
            }}
          />
          <text
            x="700"
            y="198"
            fill="var(--node-purple)"
            textAnchor="middle"
            style={{
              fontSize: "11.5px",
              fontWeight: 700,
              opacity:
                activeProtocol === "ALL" ||
                activeProtocol === "VRF" ||
                activeProtocol === "VPNv4" ||
                activeProtocol === "IPsec"
                  ? 0.9
                  : 0.2,
              transition: "opacity 0.2s",
            }}
          >
            VRF CLIENT-A
          </text>

          {/* IPsec Tunnel Label above cleared curve peak (y=80) */}
          <text
            x="500"
            y="56"
            fill="var(--node-red)"
            textAnchor="middle"
            style={{
              fontSize: "12.5px",
              fontWeight: 700,
              opacity:
                activeProtocol === "ALL" || activeProtocol === "IPsec"
                  ? 1
                  : 0.15,
              transition: "opacity 0.2s",
            }}
          >
            IPsec tunnel (CE1-A --- CE2-A)
          </text>

          {/* Subnets below CE routers */}
          <text
            x="100"
            y="316"
            fill="var(--text-main)"
            textAnchor="middle"
            style={{
              fontSize: "12px",
              fontFamily: "var(--font-mono), monospace",
              opacity:
                activeProtocol === "ALL" ||
                activeProtocol === "VRF" ||
                activeProtocol === "IPsec"
                  ? 0.9
                  : 0.2,
              transition: "opacity 0.2s",
            }}
          >
            10.1.0.0/24
          </text>
          <text
            x="900"
            y="316"
            fill="var(--text-main)"
            textAnchor="middle"
            style={{
              fontSize: "12px",
              fontFamily: "var(--font-mono), monospace",
              opacity:
                activeProtocol === "ALL" ||
                activeProtocol === "VRF" ||
                activeProtocol === "IPsec"
                  ? 0.9
                  : 0.2,
              transition: "opacity 0.2s",
            }}
          >
            10.2.0.0/24
          </text>
        </>
      )}

      {/* Connections */}
      {currentData.connections.map((conn, i) => {
        const start = getDevicePos(conn.from);
        const end = getDevicePos(conn.to);
        const active = isProtocolActive(conn.protocols, conn.from, conn.to);

        if (conn.curved) {
          const midX = (start.x + end.x) / 2;
          const offset = conn.curveOffset || 100;
          const midY = Math.min(start.y, end.y) - offset;
          return (
            <path
              key={i}
              d={`M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`}
              stroke={conn.color || "var(--text-muted)"}
              strokeWidth="2"
              fill="none"
              strokeDasharray={conn.dashed ? "5,5" : "none"}
              style={{
                opacity: active ? 1 : 0.1,
                transition: "opacity 0.2s",
              }}
              className={active ? "topology-pulse-path" : ""}
            />
          );
        }

        return (
          <line
            key={i}
            x1={start.x}
            y1={start.y}
            x2={end.x}
            y2={end.y}
            stroke={conn.color || "var(--text-muted)"}
            strokeWidth="2"
            strokeDasharray={conn.dashed ? "5,5" : "none"}
            style={{
              opacity: active ? 1 : 0.1,
              transition: "opacity 0.2s",
            }}
          />
        );
      })}

      {/* Devices */}
      {currentData.devices.map((device) => {
        const active = isProtocolActive(device.protocols);
        return (
          <g
            key={device.id}
            role="button"
            tabIndex={0}
            aria-label={`Inspect ${device.name}`}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedDevice(device);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                setSelectedDevice(device);
              }
            }}
            style={{
              cursor: "pointer",
              opacity: active ? 1 : 0.2,
              transition: "opacity 0.2s",
            }}
            className="topology-node"
          >
            <rect
              x={device.x - 60}
              y={device.y - 25}
              width="120"
              height="50"
              rx="4"
              fill="var(--card-bg)"
              stroke={
                selectedDevice?.id === device.id
                  ? "var(--heading-color)"
                  : device.color || "var(--node-cyan)"
              }
              strokeWidth={selectedDevice?.id === device.id ? "3" : "2"}
            />
            <text
              x={device.x}
              y={device.y + 5}
              textAnchor="middle"
              fill="var(--text-main)"
              style={{
                fontSize: "14px",
                fontWeight: 700,
                pointerEvents: "none",
              }}
            >
              {device.name}
            </text>
          </g>
        );
      })}
    </TopologyExplorerShell>
  );
}

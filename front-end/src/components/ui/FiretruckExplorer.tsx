"use client";

import { useState } from "react";
import TopologyExplorerShell from "@/components/ui/TopologyExplorerShell";
import { infrastructureNodes, NodeInfo } from "@/lib/data/firetruckTopology";

export default function FiretruckExplorer() {
  const [selectedNode, setSelectedNode] = useState<NodeInfo | null>(null);

  const inspectorContent = selectedNode ? (
    <div className="flex flex-col gap-3 min-w-0">
      <p
        style={{
          margin: 0,
          fontSize: "0.86rem",
          color: "var(--text-main)",
          lineHeight: "1.55",
        }}
      >
        {selectedNode.details}
      </p>
      {selectedNode.commandsOrCode.length > 0 && (
        <pre
          style={{
            margin: 0,
            padding: "12px 14px",
            borderRadius: "6px",
            border: "1px solid var(--border-color)",
            backgroundColor: "var(--code-bg)",
            color: "var(--text-main)",
            fontSize: "0.78rem",
            lineHeight: "1.55",
            overflowX: "auto",
            maxWidth: "100%",
          }}
        >
          <code>{selectedNode.commandsOrCode.join("\n")}</code>
        </pre>
      )}
    </div>
  ) : undefined;

  return (
    <TopologyExplorerShell
      title="Deployment & Pipeline Topology"
      viewBox="0 0 1000 480"
      transformOrigin="500px 240px"
      canvasHeight={480}
      panZoomOptions={{ minScale: 0.6, maxScale: 2.0, zoomFactor: 0.05 }}
      hasSelection={selectedNode !== null}
      inspectorTitle={
        selectedNode
          ? `${selectedNode.name} (${selectedNode.role})`
          : undefined
      }
      inspectorAccent={selectedNode?.color}
      inspectorContent={inspectorContent}
      emptyHint="Select any node in the architecture map above to inspect CI/CD triggers, OKD manifests, and ESP32 telemetry."
      onClearSelection={() => setSelectedNode(null)}
    >
      {/* OKD K8s Cluster Boundary Enclosure */}
      <rect
        x="480"
        y="30"
        width="500"
        height="420"
        rx="10"
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="1.5"
        strokeDasharray="4,4"
      />
      <text
        x="730"
        y="22"
        fill="var(--text-muted)"
        textAnchor="middle"
        style={{
          fontSize: "12px",
          fontWeight: 700,
          letterSpacing: "1px",
        }}
      >
        OKD / KUBERNETES CONTAINER CLUSTER
      </text>

      {/* Staging Environment Boundary Enclosure */}
      <rect
        x="500"
        y="60"
        width="460"
        height="170"
        rx="6"
        fill="none"
        stroke="var(--border-color)"
        strokeWidth="1.5"
      />
      <text
        x="515"
        y="52"
        fill="var(--node-cyan)"
        textAnchor="start"
        style={{ fontSize: "11.5px", fontWeight: 700 }}
      >
        STAGING ENVIRONMENT
      </text>

      {/* Prod Environment Boundary Enclosure */}
      <rect
        x="500"
        y="260"
        width="460"
        height="170"
        rx="6"
        fill="none"
        stroke="var(--node-red)"
        strokeWidth="1.5"
        style={{ opacity: 0.7 }}
      />
      <text
        x="515"
        y="252"
        fill="var(--node-red)"
        textAnchor="start"
        style={{ fontSize: "11.5px", fontWeight: 700 }}
      >
        PRODUCTION ENVIRONMENT
      </text>

      {/* Git Repository to actions connector */}
      <path
        d="M 100 105 L 100 190"
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="2"
        strokeDasharray="3,3"
      />

      {/* GitHub Actions to Dev Ingress Route */}
      <path
        d="M 175 210 Q 330 180 515 110"
        fill="none"
        stroke="var(--node-cyan)"
        strokeWidth="2"
      />
      <text
        x="210"
        y="145"
        fill="var(--node-cyan)"
        style={{ fontSize: "11.5px", fontWeight: 700 }}
      >
        Push main {"=>"} Deploy Staging
      </text>

      {/* GitHub Actions to Prod Ingress Route */}
      <path
        d="M 175 230 Q 330 280 515 310"
        fill="none"
        stroke="var(--node-red)"
        strokeWidth="2"
      />
      <text
        x="210"
        y="235"
        fill="var(--node-red)"
        style={{ fontSize: "11.5px", fontWeight: 700 }}
      >
        Push tag v* {"=>"} Deploy Production
      </text>

      {/* ESP32 WebSockets to OKD Ingress Router */}
      <path
        d="M 175 390 Q 400 320 515 100"
        fill="none"
        stroke="var(--node-sky)"
        strokeWidth="1.5"
        strokeDasharray="3,3"
      />
      <path
        d="M 175 410 Q 330 360 515 300"
        fill="none"
        stroke="var(--node-sky)"
        strokeWidth="2"
      />
      <text
        x="300"
        y="385"
        fill="var(--node-cyan)"
        style={{ fontSize: "11.5px", fontWeight: 700 }}
      >
        WebSocket Stream (STOMP)
      </text>

      {/* Internal Dev connections */}
      <path
        d="M 625 100 L 665 100"
        fill="none"
        stroke="var(--node-cyan)"
        strokeWidth="1.5"
      />
      <path
        d="M 570 120 L 570 160"
        fill="none"
        stroke="var(--node-cyan)"
        strokeWidth="1.5"
      />
      <path
        d="M 775 100 L 815 100"
        fill="none"
        stroke="var(--node-cyan)"
        strokeWidth="1.5"
      />
      <path
        d="M 720 120 Q 645 150 625 180"
        fill="none"
        stroke="var(--node-sky)"
        strokeWidth="1.5"
        strokeDasharray="2,2"
      />
      <text
        x="690"
        y="155"
        fill="var(--node-cyan)"
        style={{ fontSize: "11px", fontWeight: 700 }}
      >
        STOMP Push
      </text>

      {/* Internal Prod connections */}
      <path
        d="M 625 300 L 665 300"
        fill="none"
        stroke="var(--node-red)"
        strokeWidth="1.5"
      />
      <path
        d="M 570 320 L 570 360"
        fill="none"
        stroke="var(--node-red)"
        strokeWidth="1.5"
      />
      <path
        d="M 775 300 L 815 300"
        fill="none"
        stroke="var(--node-red)"
        strokeWidth="1.5"
      />
      <path
        d="M 720 320 Q 645 350 625 380"
        fill="none"
        stroke="var(--node-sky)"
        strokeWidth="1.5"
        strokeDasharray="2,2"
      />
      <text
        x="690"
        y="355"
        fill="var(--node-cyan)"
        style={{ fontSize: "11px", fontWeight: 700 }}
      >
        STOMP Push
      </text>

      {/* Render Nodes */}
      {infrastructureNodes.map((node) => {
        const isSelected = selectedNode?.id === node.id;
        return (
          <g
            key={node.id}
            role="button"
            tabIndex={0}
            aria-label={`Inspect ${node.name} (${node.role})`}
            className="topology-node"
            transform={`translate(${node.x}, ${node.y})`}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedNode(node);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                setSelectedNode(node);
              }
            }}
            style={{ cursor: "pointer" }}
          >
            <rect
              x={-node.width / 2}
              y={-node.height / 2}
              width={node.width}
              height={node.height}
              rx="6"
              fill="var(--card-bg)"
              stroke={isSelected ? "var(--heading-color)" : node.color}
              strokeWidth={isSelected ? "2.5" : "1.5"}
            />
            <text
              x="0"
              y="-3"
              fill="var(--text-main)"
              textAnchor="middle"
              style={{
                fontSize: "11px",
                fontWeight: 700,
                pointerEvents: "none",
              }}
            >
              {node.name}
            </text>
            <text
              x="0"
              y="12"
              fill="var(--text-muted)"
              textAnchor="middle"
              style={{ fontSize: "10px", pointerEvents: "none" }}
            >
              {node.role}
            </text>
          </g>
        );
      })}
    </TopologyExplorerShell>
  );
}

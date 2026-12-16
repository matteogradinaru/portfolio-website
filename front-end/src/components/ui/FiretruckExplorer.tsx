"use client";

import { useState } from "react";
import { useSvgPanZoom } from "@/lib/hooks/useSvgPanZoom";
import { infrastructureNodes, NodeInfo } from "@/lib/data/firetruckTopology";

export default function FiretruckExplorer() {
  const [selectedNode, setSelectedNode] = useState<NodeInfo | null>(null);

  const {
    scale,
    pan,
    isDragging,
    isFullscreen,
    setIsFullscreen,
    svgRef,
    touchAction,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleClickCapture,
    zoomIn,
    zoomOut,
    resetZoom,
  } = useSvgPanZoom({ minScale: 0.6, maxScale: 2.0, zoomFactor: 0.05 });

  return (
    <div
      style={{
        marginTop: isFullscreen ? "0px" : "20px",
        marginRight: "0px",
        marginBottom: "0px",
        marginLeft: "0px",
        paddingTop: "0px",
        paddingRight: "0px",
        paddingBottom: "0px",
        paddingLeft: "0px",
        border: isFullscreen ? "none" : "1px solid var(--border-color)",
        borderRadius: isFullscreen ? "0px" : "12px",
        overflow: "hidden",
        backgroundColor: "var(--bg-color)",
        color: "var(--text-main)",
        ...(isFullscreen
          ? {
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              zIndex: 9999,
              display: "flex",
              flexDirection: "column",
              backdropFilter: "blur(30px)",
              WebkitBackdropFilter: "blur(30px)",
              backgroundColor: "var(--card-bg)",
            }
          : {}),
      }}
    >
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid var(--border-color)",
          backgroundColor: "var(--card-bg)",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontWeight: "bold",
            fontSize: "0.9rem",
            paddingLeft: "20px",
            color: "var(--text-main)",
          }}
        >
          Deployment Topology
        </span>
        <button
          type="button"
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          onClick={() => setIsFullscreen(!isFullscreen)}
          style={{
            padding: "12px 20px",
            border: "none",
            backgroundColor: "var(--card-bg)",
            color: "var(--text-main)",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "0.85rem",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            borderLeft: "1px solid var(--border-color)",
            alignSelf: "stretch",
          }}
        >
          {isFullscreen ? "Exit Fullscreen ✕" : "Fullscreen ⛶"}
        </button>
      </div>

      <div
        style={{
          padding: "20px",
          ...(isFullscreen
            ? {
                flex: 1,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }
            : {}),
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: isFullscreen ? "calc(100vh - 350px)" : "480px",
            backgroundColor: "var(--bg-color)",
            borderRadius: "8px",
            border: "1px solid var(--border-color)",
            overflow: "hidden",
            ...(isFullscreen ? { flex: 1, minHeight: "250px" } : {}),
          }}
        >
          {/* Zoom Controls */}
          <div
            style={{
              position: "absolute",
              right: "15px",
              bottom: "15px",
              display: "flex",
              flexDirection: "column",
              gap: "5px",
              zIndex: 10,
            }}
          >
            <button
              type="button"
              aria-label="Zoom in"
              onClick={zoomIn}
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "4px",
                border: "1px solid var(--border-color)",
                backgroundColor: "var(--card-bg)",
                color: "var(--text-main)",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              +
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              onClick={zoomOut}
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "4px",
                border: "1px solid var(--border-color)",
                backgroundColor: "var(--card-bg)",
                color: "var(--text-main)",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              -
            </button>
            <button
              type="button"
              aria-label="Reset zoom and pan"
              onClick={resetZoom}
              style={{
                width: "45px",
                height: "25px",
                borderRadius: "4px",
                border: "1px solid var(--border-color)",
                backgroundColor: "var(--card-bg)",
                color: "var(--text-main)",
                cursor: "pointer",
                fontSize: "10px",
              }}
            >
              Reset
            </button>
          </div>

          <svg
            ref={svgRef}
            width="100%"
            height="100%"
            viewBox="0 0 1000 480"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              cursor: isDragging ? "grabbing" : "grab",
              touchAction,
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onClickCapture={handleClickCapture}
          >
            <g
              transform={`translate(${pan.x}, ${pan.y}) scale(${scale})`}
              style={{
                transformOrigin: "500px 240px",
                transition: isDragging ? "none" : "transform 0.1s ease-out",
              }}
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
                  fontSize: "11.5px",
                  fontWeight: "bold",
                  letterSpacing: "1px",
                }}
              >
                OKD / KUBERNETES CONTAINER CLUSTER
              </text>

              {/* Dev Environment Boundary Enclosure */}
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
                style={{ fontSize: "10.5px", fontWeight: "bold" }}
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
                style={{ fontSize: "10.5px", fontWeight: "bold" }}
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

              {/* Github Actions to Dev Ingress Route */}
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
                style={{ fontSize: "11px", fontWeight: "bold" }}
              >
                Push main {"=>"} Deploy Staging
              </text>

              {/* Github Actions to Prod Ingress Route */}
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
                style={{ fontSize: "11px", fontWeight: "bold" }}
              >
                Push tag v* {"=>"} Deploy Production
              </text>

              {/* ESP32 WebSockets to OKD Ingress Router (via Wi-Fi/Internet) */}
              {/* To Staging Ingress */}
              <path
                d="M 175 390 Q 400 320 515 100"
                fill="none"
                stroke="var(--node-sky)"
                strokeWidth="1.5"
                strokeDasharray="3,3"
              />
              {/* To Prod Ingress */}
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
                style={{ fontSize: "11px", fontWeight: "bold" }}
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
                style={{ fontSize: "9.5px", fontWeight: "bold" }}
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
                style={{ fontSize: "9.5px", fontWeight: "bold" }}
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
                    {/* Box Shape */}
                    <rect
                      x={-node.width / 2}
                      y={-node.height / 2}
                      width={node.width}
                      height={node.height}
                      rx="6"
                      fill="var(--card-bg)"
                      stroke={isSelected ? "var(--text-main)" : node.color}
                      strokeWidth={isSelected ? "2.5" : "1.5"}
                      style={{
                        transition: "all 0.2s",
                      }}
                    />
                    {/* Title */}
                    <text
                      x="0"
                      y="-4"
                      fill="var(--text-main)"
                      textAnchor="middle"
                      style={{ fontSize: "11px", fontWeight: "bold" }}
                    >
                      {node.name}
                    </text>
                    {/* Subtitle */}
                    <text
                      x="0"
                      y="12"
                      fill="var(--text-muted)"
                      textAnchor="middle"
                      style={{ fontSize: "8.5px" }}
                    >
                      {node.role}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        {/* Details Panel below SVG Map */}
        <div
          style={{
            marginTop: "15px",
            minHeight: "140px",
            padding: "16px",
            backgroundColor: "var(--card-bg)",
            borderRadius: "8px",
            border: "1px solid var(--border-color)",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            ...(isFullscreen
              ? {
                  maxHeight: "260px",
                  overflowY: "auto",
                }
              : {}),
          }}
        >
          {selectedNode ? (
            <div className="flex flex-col gap-3 min-w-0">
              <div>
                <h4
                  style={{
                    margin: 0,
                    fontSize: "1.05rem",
                    color: selectedNode.color,
                    fontWeight: "bold",
                  }}
                >
                  {selectedNode.name} ({selectedNode.role})
                </h4>
                <p
                  style={{
                    marginTop: "8px",
                    fontSize: "0.85rem",
                    color: "var(--text-main)",
                    lineHeight: "1.5",
                  }}
                >
                  {selectedNode.details}
                </p>
              </div>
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
          ) : (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "100px",
                color: "var(--text-main)",
                fontSize: "0.9rem",
              }}
            >
              Click on any node in the architecture map above to inspect the
              integration pipeline, firmware protocols, and OKD configurations.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

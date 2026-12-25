"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { X } from "lucide-react";
import { useSvgPanZoom } from "@/lib/hooks/useSvgPanZoom";
import {
  ExplorerFullscreenButton,
  ExplorerZoomControls,
} from "@/components/ui/ExplorerControls";

export interface TopologyFilterOption {
  id: string;
  label: string;
}

interface TopologyExplorerShellProps {
  title: string;
  headerLeft?: ReactNode;
  filters?: TopologyFilterOption[];
  activeFilter?: string;
  onFilterChange?: (id: string) => void;
  notice?: ReactNode;
  legend?: ReactNode;
  viewBox: string;
  transformOrigin: string;
  canvasHeight?: number;
  panZoomOptions?: {
    minScale?: number;
    maxScale?: number;
    zoomFactor?: number;
  };
  svgBackdrop?: ReactNode;
  children: ReactNode;
  hasSelection: boolean;
  inspectorTitle?: string;
  inspectorAccent?: string;
  inspectorTags?: string[];
  inspectorContent?: ReactNode;
  emptyHint?: string;
  onClearSelection: () => void;
  resetSignal?: string | number;
}

export default function TopologyExplorerShell({
  title,
  headerLeft,
  filters,
  activeFilter,
  onFilterChange,
  notice,
  legend,
  viewBox,
  transformOrigin,
  canvasHeight = 500,
  panZoomOptions,
  svgBackdrop,
  children,
  hasSelection,
  inspectorTitle,
  inspectorAccent,
  inspectorTags,
  inspectorContent,
  emptyHint = "Select any component above to inspect its details and configuration.",
  onClearSelection,
  resetSignal,
}: TopologyExplorerShellProps) {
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
  } = useSvgPanZoom(panZoomOptions);

  const prevResetSignalRef = useRef(resetSignal);
  useEffect(() => {
    if (prevResetSignalRef.current !== resetSignal) {
      prevResetSignalRef.current = resetSignal;
      resetZoom();
    }
  }, [resetSignal, resetZoom]);

  const hasFilters = Boolean(filters && filters.length > 0 && onFilterChange);

  const filterBar = hasFilters ? (
    <div className="topology-filters" role="group" aria-label="Topology filters">
      {filters!.map((filter) => {
        const isActive = activeFilter === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onFilterChange!(filter.id)}
            className={
              isActive
                ? "topology-filter-btn topology-filter-btn-active"
                : "topology-filter-btn"
            }
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  ) : null;

  const inspectorBody = (
    <>
      <div className="topology-inspector-header">
        <div>
          <h3
            className="topology-inspector-title"
            style={{ color: inspectorAccent || "var(--heading-color)" }}
          >
            {inspectorTitle}
          </h3>
          {inspectorTags && inspectorTags.length > 0 && (
            <div className="topology-inspector-tags">
              {inspectorTags.map((tag) => (
                <span key={tag} className="topology-badge">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <button
          type="button"
          className="topology-close-btn"
          aria-label="Close inspector"
          onClick={onClearSelection}
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>
      {inspectorContent}
    </>
  );

  return (
    <div
      className={
        isFullscreen
          ? "topology-shell topology-shell-fullscreen"
          : "topology-shell"
      }
      style={{ "--topology-canvas-height": `${canvasHeight}px` } as CSSProperties}
    >
      <div className="topology-topbar">
        <div className="topology-topbar-left">
          {headerLeft ?? <span className="topology-title">{title}</span>}
        </div>
        {isFullscreen && hasFilters && (
          <div className="topology-topbar-center">{filterBar}</div>
        )}
        <div className="topology-topbar-right">
          <ExplorerFullscreenButton
            isFullscreen={isFullscreen}
            onToggle={() => setIsFullscreen((prev) => !prev)}
          />
        </div>
      </div>

      {!isFullscreen && hasFilters && (
        <div className="topology-filters-inline">{filterBar}</div>
      )}

      {notice && <div className="topology-notice">{notice}</div>}

      <div className="topology-workspace">
        <div className="topology-canvas-wrap">
          <svg
            ref={svgRef}
            width="100%"
            height="100%"
            viewBox={viewBox}
            style={{
              position: "absolute",
              inset: 0,
              cursor: isDragging ? "grabbing" : "grab",
              touchAction,
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onClickCapture={handleClickCapture}
            onClick={() => {
              if (hasSelection) onClearSelection();
            }}
          >
            {svgBackdrop}
            <g
              transform={`translate(${pan.x}, ${pan.y}) scale(${scale})`}
              style={{
                transformOrigin,
                transition: isDragging ? "none" : "transform 0.1s ease-out",
              }}
            >
              {children}
            </g>
          </svg>

          {isFullscreen && legend && (
            <div className="topology-legend-floating">{legend}</div>
          )}

          {isFullscreen && !hasSelection && (
            <div className="topology-hint-pill">Click any node to inspect</div>
          )}

          <ExplorerZoomControls
            onZoomIn={zoomIn}
            onZoomOut={zoomOut}
            onReset={resetZoom}
          />
        </div>

        {!isFullscreen && legend && (
          <div className="topology-legend-inline">{legend}</div>
        )}

        {isFullscreen ? (
          hasSelection ? (
            <aside className="topology-drawer" aria-label="Component inspector">
              {inspectorBody}
            </aside>
          ) : null
        ) : (
          <div className="topology-inspector">
            {hasSelection ? (
              inspectorBody
            ) : (
              <div className="topology-inspector-empty">{emptyHint}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

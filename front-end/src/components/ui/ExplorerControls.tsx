"use client";

import { Maximize2, Minimize2, Minus, Plus } from "lucide-react";

export function ExplorerFullscreenButton({
  isFullscreen,
  onToggle,
}: {
  isFullscreen: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className="explorer-fullscreen-btn"
      aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
      onClick={onToggle}
    >
      {isFullscreen ? (
        <>
          <Minimize2 size={14} aria-hidden="true" />
          <span>Exit Fullscreen</span>
        </>
      ) : (
        <>
          <Maximize2 size={14} aria-hidden="true" />
          <span>Fullscreen</span>
        </>
      )}
    </button>
  );
}

export function ExplorerZoomControls({
  onZoomIn,
  onZoomOut,
  onReset,
}: {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
}) {
  return (
    <div className="explorer-zoom-bar" role="group" aria-label="Zoom controls">
      <button
        type="button"
        className="explorer-zoom-btn"
        aria-label="Zoom out"
        onClick={onZoomOut}
      >
        <Minus size={14} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="explorer-zoom-btn explorer-zoom-btn-fit"
        aria-label="Reset zoom and pan"
        onClick={onReset}
      >
        Fit
      </button>
      <button
        type="button"
        className="explorer-zoom-btn"
        aria-label="Zoom in"
        onClick={onZoomIn}
      >
        <Plus size={14} aria-hidden="true" />
      </button>
    </div>
  );
}

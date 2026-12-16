"use client";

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
      aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
      onClick={onToggle}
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
  const iconBtnStyle = {
    width: "30px",
    height: "30px",
    borderRadius: "4px",
    border: "1px solid var(--border-color)",
    backgroundColor: "var(--card-bg)",
    color: "var(--text-main)",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px",
  } as const;

  return (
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
        onClick={onZoomIn}
        style={iconBtnStyle}
      >
        +
      </button>
      <button
        type="button"
        aria-label="Zoom out"
        onClick={onZoomOut}
        style={iconBtnStyle}
      >
        -
      </button>
      <button
        type="button"
        aria-label="Reset zoom and pan"
        onClick={onReset}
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
  );
}

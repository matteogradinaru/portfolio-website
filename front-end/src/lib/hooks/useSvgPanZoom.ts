"use client";

import {
  useState,
  useEffect,
  useRef,
  useCallback,
  PointerEvent,
  MouseEvent,
} from "react";

interface PanZoomOptions {
  minScale?: number;
  maxScale?: number;
  zoomFactor?: number;
}

interface PointerDragState {
  pointerId: number;
  startX: number;
  startY: number;
  originPanX: number;
  originPanY: number;
  unitScale: number;
  hasDragged: boolean;
}

const DRAG_THRESHOLD_PX = 6;

export function useSvgPanZoom(options: PanZoomOptions = {}) {
  const { minScale = 0.5, maxScale = 2.5, zoomFactor = 0.05 } = options;

  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pointerStateRef = useRef<PointerDragState | null>(null);
  const suppressClickRef = useRef(false);

  const canTouchPan = scale > 1 || isFullscreen;
  const touchAction: "none" | "auto" = canTouchPan ? "none" : "auto";

  // Wheel zoom handling
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault();
        if (e.deltaY < 0) {
          setScale((prev) => Math.min(prev + zoomFactor, maxScale));
        } else {
          setScale((prev) => Math.max(prev - zoomFactor, minScale));
        }
      }
    };

    svgEl.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      svgEl.removeEventListener("wheel", handleWheel);
    };
  }, [maxScale, minScale, zoomFactor]);

  // Fullscreen escape key handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFullscreen(false);
      }
    };
    if (isFullscreen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isFullscreen]);

  // Unified pointer (mouse + touch) drag events
  const handlePointerDown = (e: PointerEvent<SVGSVGElement>) => {
    suppressClickRef.current = false;
    if (!e.isPrimary) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (e.pointerType !== "mouse" && !canTouchPan) return;

    const svgEl = e.currentTarget;
    const rect = svgEl.getBoundingClientRect();
    const vb = svgEl.viewBox?.baseVal;
    const unitScale =
      vb && vb.width > 0 && vb.height > 0 && rect.width > 0 && rect.height > 0
        ? Math.max(vb.width / rect.width, vb.height / rect.height)
        : 1;

    pointerStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originPanX: pan.x,
      originPanY: pan.y,
      unitScale,
      hasDragged: false,
    };
  };

  const handlePointerMove = (e: PointerEvent<SVGSVGElement>) => {
    const state = pointerStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (!state.hasDragged) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
      state.hasDragged = true;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }

    setPan({
      x: state.originPanX + dx * state.unitScale,
      y: state.originPanY + dy * state.unitScale,
    });
  };

  const handlePointerUp = (e: PointerEvent<SVGSVGElement>) => {
    const state = pointerStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    if (state.hasDragged) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore if pointer capture was already released
      }
    }

    pointerStateRef.current = null;
    setIsDragging(false);
  };

  const handleClickCapture = (e: MouseEvent<SVGSVGElement>) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      e.stopPropagation();
      e.preventDefault();
    }
  };

  const zoomIn = () => setScale((prev) => Math.min(prev + 0.15, maxScale));
  const zoomOut = () => setScale((prev) => Math.max(prev - 0.15, minScale));
  const resetZoom = useCallback(() => {
    pointerStateRef.current = null;
    setIsDragging(false);
    setScale(1);
    setPan({ x: 0, y: 0 });
  }, []);

  return {
    scale,
    setScale,
    pan,
    setPan,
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
  };
}

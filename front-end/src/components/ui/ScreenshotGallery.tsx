"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface ScreenshotItem {
  src: string;
  title: string;
}

export default function ScreenshotGallery({
  screenshots,
}: {
  screenshots: readonly ScreenshotItem[];
}) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIdx(null);
      } else if (e.key === "ArrowLeft") {
        setActiveIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + screenshots.length) % screenshots.length,
        );
      } else if (e.key === "ArrowRight") {
        setActiveIdx((prev) =>
          prev === null ? null : (prev + 1) % screenshots.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden"; // lock background scrolling

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIdx, screenshots.length]);

  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "15px",
          marginTop: "10px",
        }}
      >
        {screenshots.map((img, idx) => (
          <button
            key={img.src}
            type="button"
            className="screenshot-thumb"
            aria-label={`Open ${img.title} screenshot in lightbox`}
            onClick={() => setActiveIdx(idx)}
          >
            <img
              src={img.src}
              alt={img.title}
              width={1920}
              height={1080}
              loading="lazy"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            <span
              style={{
                display: "block",
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                background: "rgba(0,0,0,0.8)",
                color: "#fff",
                padding: "6px 10px",
                fontSize: "0.75rem",
                textAlign: "center",
                borderTop: "1px solid rgba(255, 255, 255, 0.18)",
              }}
            >
              {img.title}
            </span>
          </button>
        ))}
      </div>

      {activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot lightbox"
          onClick={() => setActiveIdx(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.88)",
            zIndex: 10000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            padding: "20px",
            overscrollBehavior: "contain",
          }}
        >
          <button
            type="button"
            autoFocus
            aria-label="Close screenshot lightbox"
            onClick={() => setActiveIdx(null)}
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              background: "rgba(0,0,0,0.55)",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              borderRadius: "6px",
              color: "#fff",
              fontSize: "0.9rem",
              padding: "8px 14px",
              cursor: "pointer",
              fontWeight: "600",
              zIndex: 10002,
            }}
          >
            <X size={16} aria-hidden="true" />
            <span>Close (Esc)</span>
          </button>

          <button
            type="button"
            aria-label="Previous screenshot"
            className="lightbox-arrow lightbox-arrow-prev"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((prev) =>
                prev === null
                  ? null
                  : (prev - 1 + screenshots.length) % screenshots.length,
              );
            }}
          >
            <ChevronLeft size={24} aria-hidden="true" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              maxWidth: "80%",
              maxHeight: "80%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <img
              src={screenshots[activeIdx].src}
              alt={screenshots[activeIdx].title}
              width={1920}
              height={1080}
              style={{
                maxWidth: "100%",
                maxHeight: "80vh",
                width: "auto",
                height: "auto",
                borderRadius: "8px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
              }}
            />
            <div
              style={{
                marginTop: "10px",
                color: "#fff",
                fontSize: "0.9rem",
                fontWeight: "500",
                backgroundColor: "rgba(0,0,0,0.65)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
                padding: "6px 12px",
                borderRadius: "6px",
              }}
            >
              {screenshots[activeIdx].title} ({activeIdx + 1} /{" "}
              {screenshots.length})
            </div>
          </div>

          <button
            type="button"
            aria-label="Next screenshot"
            className="lightbox-arrow lightbox-arrow-next"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((prev) =>
                prev === null ? null : (prev + 1) % screenshots.length,
              );
            }}
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}

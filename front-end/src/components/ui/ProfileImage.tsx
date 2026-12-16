"use client";

export default function ProfileImage() {
  return (
    <img
      src="/profile.jpeg"
      alt="Matteo"
      width={180}
      height={180}
      draggable={false}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        width: "180px",
        height: "180px",
        borderRadius: "50%",
        objectFit: "cover",
        userSelect: "none",
        WebkitUserSelect: "none",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
      }}
    />
  );
}

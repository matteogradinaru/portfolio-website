"use client";

export default function ProfileImage() {
  return (
    <img
      src="/profile.jpeg"
      alt="Matteo"
      width={220}
      height={220}
      draggable={false}
      onContextMenu={(e) => e.preventDefault()}
      className="profile-image"
    />
  );
}

import React from "react";

export default function LoadingSpinner({ size = 6 }) {
  // size is tailwind scale e.g. 6 => h-6 w-6
  const cls = `h-${size} w-${size} animate-spin inline-block`;
  // Tailwind doesn't accept dynamic class building for arbitrary h-/w- in dev environment easily,
  // so use inline style fallback for size (pixels) if class doesn't work in your setup.
  const px = size * 4; // approx
  return (
    <svg
      style={{ height: px, width: px }}
      viewBox="0 0 50 50"
      className="animate-spin"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="25"
        cy="25"
        r="20"
        fill="none"
        stroke="rgba(0,0,0,0.1)"
        strokeWidth="6"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        d="M45 25a20 20 0 0 1-20 20"
        strokeLinecap="round"
      />
    </svg>
  );
}

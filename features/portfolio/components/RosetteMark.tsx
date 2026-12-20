"use client";

import React from "react";

const PETAL_COLORS = [
  "#eb8f4b", // orange
  "#e15f60", // red
  "#e597b4", // pink
  "#6699c4", // blue
  "#569d7b", // green
  "#efb24a", // yellow
];

interface RosetteMarkProps {
  size?: number;
  className?: string;
}

export default function RosetteMark({ size = 24, className = "" }: RosetteMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {PETAL_COLORS.map((color, idx) => (
        <ellipse
          key={color}
          cx="20"
          cy="10.2"
          rx="4.6"
          ry="7.6"
          fill={color}
          transform={`rotate(${idx * 60} 20 20)`}
          opacity="0.96"
        />
      ))}
      <circle cx="20" cy="20" r="3.4" fill="#101010" />
    </svg>
  );
}

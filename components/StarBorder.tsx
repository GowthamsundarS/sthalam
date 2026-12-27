"use client";

import React from "react";

type StarBorderProps = {
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
  color?: string;
  trailColor?: string;
  duration?: number;
  direction?: "clockwise" | "counterclockwise";
  stars?: number;
  trailLength?: number;
  thickness?: number;
  radius?: number;
  glow?: number;
  hover?: "lap" | "glow" | "none";
  sparkle?: boolean;
  clickPulse?: boolean;
  theme?: "dark" | "light";
  style?: React.CSSProperties;
} & React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement>;

export default function StarBorder({
  as: Component = "button",
  className = "",
  color = "#ffffff",
  trailColor = "#ffffff",
  duration = 4,
  direction = "clockwise",
  stars = 1,
  trailLength = 0.3,
  thickness = 1,
  radius = 12,
  glow = 0.6,
  hover = "lap",
  sparkle = false,
  clickPulse = false,
  theme = "dark",
  style,
  children,
  ...props
}: StarBorderProps) {
  const dir = direction === "counterclockwise" ? "reverse" : "normal";
  const trail = Math.max(0.05, Math.min(0.95, trailLength));
  const bg = theme === "dark" ? "rgba(10,63,82,.96)" : "rgba(255,255,255,.96)";
  const shadow = `0 0 ${Math.round(18 * glow)}px rgba(255,255,255,${0.18 * glow})`;

  return (
    <Component
      className={`star-border ${clickPulse ? "star-border--pulse" : ""} ${hover === "lap" ? "star-border--hover-lap" : ""} ${className}`}
      style={{
        ...style,
        padding: `${thickness}px`,
        borderRadius: radius,
        boxShadow: shadow,
        ["--sb-color" as string]: color,
        ["--sb-trail" as string]: trailColor,
        ["--sb-duration" as string]: `${duration}s`,
        ["--sb-direction" as string]: dir,
        ["--sb-trail-stop" as string]: `${trail * 100}%`,
        ["--sb-bg" as string]: bg,
        ["--sb-radius" as string]: `${Math.max(0, radius - thickness)}px`,
      }}
      {...props}
    >
      <span className="star-border__glow" aria-hidden="true" />
      {Array.from({ length: Math.max(1, stars) }).map((_, i) => (
        <span
          key={i}
          className="star-border__orbit"
          aria-hidden="true"
          style={{ animationDelay: `${(i * duration) / Math.max(1, stars)}s` }}
        >
          <span className={`star-border__star ${sparkle ? "star-border__star--sparkle" : ""}`} />
        </span>
      ))}
      <span className="star-border__inner">{children}</span>
    </Component>
  );
}

"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Direction = "vertical" | "horizontal";

interface AnimatedContentProps {
  children: React.ReactNode;
  distance?: number;
  direction?: Direction;
  reverse?: boolean;
  duration?: number;
  ease?: string;
  initialOpacity?: number;
  animateOpacity?: boolean;
  scale?: number;
  blur?: number;
  stagger?: number;
  threshold?: number;
  delay?: number;
  className?: string;
  onComplete?: () => void;
}

export default function AnimatedContent({
  children,
  distance = 100,
  direction = "vertical",
  reverse = false,
  duration = 0.8,
  ease = "power3.out",
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  blur = 0,
  stagger = 0.08,
  threshold = 0.1,
  delay = 0,
  className,
  onComplete,
}: AnimatedContentProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const axis = direction === "horizontal" ? "x" : "y";
      const offset = reverse ? -distance : distance;
      const targets = stagger > 0 && el.children.length > 1 ? Array.from(el.children) : el;

      gsap.fromTo(
        targets,
        {
          [axis]: offset,
          scale,
          opacity: animateOpacity ? initialOpacity : 1,
          filter: blur > 0 ? `blur(${blur}px)` : "blur(0px)",
        },
        {
          [axis]: 0,
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          duration,
          ease,
          delay,
          stagger: stagger > 0 && el.children.length > 1 ? stagger : 0,
          clearProps: "transform,filter",
          onComplete,
          scrollTrigger: {
            trigger: el,
            start: `top ${100 - threshold * 100}%`,
            toggleActions: "play none none none",
            once: true,
          },
        },
      );
    },
    { scope: ref, dependencies: [distance, direction, reverse, duration, ease, initialOpacity, animateOpacity, scale, blur, stagger, threshold, delay] },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

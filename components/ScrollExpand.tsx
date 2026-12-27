"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ScrollExpandProps = {
  src: string;
  alt?: string;
  title?: string;
  scrollHint?: string;
  useWindowScroll?: boolean;
  mediaZoom?: number;
  autoExpandDuration?: number;
  className?: string;
  children?: React.ReactNode;
};

export default function ScrollExpand({
  src,
  alt = "",
  title,
  scrollHint,
  useWindowScroll = false,
  mediaZoom = 1,
  autoExpandDuration,
  className = "",
  children,
}: ScrollExpandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(autoExpandDuration ? 0 : 0);

  useEffect(() => {
    if (autoExpandDuration && autoExpandDuration > 0) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        setProgress(1);
        return;
      }
      const start = performance.now();
      let raf = 0;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / autoExpandDuration);
        // easeInOutCubic
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        setProgress(eased);
        if (t < 1) raf = window.requestAnimationFrame(tick);
      };
      raf = window.requestAnimationFrame(tick);
      return () => window.cancelAnimationFrame(raf);
    }

    if (!useWindowScroll) return;
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, window.innerHeight * 0.8);
      const p = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [autoExpandDuration, useWindowScroll]);

  const frameWidth = 34 + (100 - 34) * progress;
  const frameHeight = 34 + (100 - 34) * progress;
  const radius = 10 * (1 - progress);
  const scale = 1 + (mediaZoom - 1) * (1 - progress) * 0.2;

  return (
    <div
      ref={ref}
      className={`scroll-expand ${className}`}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        background: "#000",
      }}
    >
      <div
        className="scroll-expand__frame"
        style={{
          position: "relative",
          width: `${frameWidth}vw`,
          height: `${frameHeight}vh`,
          maxWidth: "100%",
          maxHeight: "100%",
          borderRadius: `${radius}px`,
          overflow: "hidden",
          transition: autoExpandDuration ? undefined : "width .1s linear, height .1s linear, border-radius .1s linear",
          boxShadow: "none",
          background: "#000",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          preload
          sizes="100vw"
          style={{ objectFit: "cover", transform: `scale(${scale})` }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            pointerEvents: "none",
          }}
        >
          <div style={{ pointerEvents: "auto", textAlign: "center" }}>{children}</div>
        </div>
        {(title || scrollHint) && (
          <div
            style={{
              position: "absolute",
              insetInline: 0,
              bottom: 24,
              textAlign: "center",
              color: "white",
              opacity: 1 - progress * 1.5,
            }}
          >
            {title && <div style={{ fontSize: "clamp(28px,4vw,56px)", fontWeight: 600 }}>{title}</div>}
            {scrollHint && <div style={{ marginTop: 8, fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase" }}>{scrollHint}</div>}
          </div>
        )}
      </div>
    </div>
  );
}

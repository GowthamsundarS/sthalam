"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface ParallaxPlateProps {
  src: string;
  alt: string;
}

export function ParallaxPlate({ src, alt }: ParallaxPlateProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.fromTo(
        ".rg-plate__inner",
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: root },
  );

  return (
    <section className="rg-plate" ref={root} data-theme="dark" aria-label={alt}>
      <div className="rg-plate__inner">
        <Image src={src} alt={alt} fill sizes="100vw" />
      </div>
    </section>
  );
}

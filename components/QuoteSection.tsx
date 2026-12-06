"use client";

import { useRef } from "react";
import { quote } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";

export function QuoteSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.from(".rg-quote__text, .rg-quote__author", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".rg-quote__inner",
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <section
      className="rg-quote"
      ref={root}
      data-theme="light"
      aria-label="Studio philosophy"
    >
      <div className="rg-quote__marquee" aria-hidden="true">
        <div className="rg-marqueeTrack">
          {[0, 1, 2, 3].map((i) => (
            <span className="rg-marqueeWord" key={i}>
              {quote.marquee}
            </span>
          ))}
        </div>
      </div>

      <div className="rg-quote__inner">
        <blockquote className="rg-quote__text">{quote.text}</blockquote>
        <p className="rg-quote__author">{quote.author}</p>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useMemo, useRef } from "react";
import { quote } from "@/data/content";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function QuoteSection() {
  const root = useRef<HTMLElement>(null);
  const words = useMemo(() => quote.text.trim().split(/\s+/), []);

  useEffect(() => {
    const section = root.current;
    if (!section) return;

    const wordEls = Array.from(section.querySelectorAll<HTMLElement>(".rg-quote__word"));
    if (wordEls.length === 0) return;

    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyReduced = () => {
      for (const el of wordEls) {
        el.style.opacity = "1";
        el.style.filter = "none";
        el.style.transform = "none";
      }
    };

    const renderAtCurrentScroll = () => {
      if (motionMq.matches) {
        applyReduced();
        return;
      }

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const travel = Math.max(1, rect.height - vh);
      // Begin revealing smoothly right as the pinned stage nears the top, finish at 85%
      const leadIn = Math.min(vh * 0.18, 150);
      const progress = clamp((-rect.top + leadIn) / (travel + leadIn), 0, 1);

      const finishAt = 0.85;
      const wordWindow = 0.18;
      const count = wordEls.length;
      const span = finishAt - wordWindow;

      for (let i = 0; i < count; i++) {
        const wordStart = count > 1 ? (i / (count - 1)) * span : 0;
        const rawT = clamp((progress - wordStart) / wordWindow, 0, 1);
        const eased = easeOutCubic(rawT);
        const el = wordEls[i];

        if (rawT >= 1) {
          el.style.opacity = "1";
          el.style.filter = "none";
          el.style.transform = "translate3d(0, 0px, 0)";
        } else if (rawT <= 0) {
          el.style.opacity = "0.14";
          el.style.filter = "blur(6px)";
          el.style.transform = "translate3d(0, 12px, 0)";
        } else {
          el.style.opacity = (0.14 + 0.86 * eased).toFixed(3);
          el.style.filter = `blur(${((1 - eased) * 6).toFixed(2)}px)`;
          el.style.transform = `translate3d(0, ${((1 - eased) * 12).toFixed(2)}px, 0)`;
        }
      }
    };

    let rafId = 0;
    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        renderAtCurrentScroll();
      });
    };

    renderAtCurrentScroll();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    motionMq.addEventListener("change", renderAtCurrentScroll);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      motionMq.removeEventListener("change", renderAtCurrentScroll);
    };
  }, [words]);

  return (
    <section
      className="rg-quote"
      ref={root}
      data-theme="light"
      aria-label="Sthalam manifesto"
    >
      <div className="rg-quote__sticky">
        <div className="rg-quote__inner">
          <p className="rg-quote__text">
            {words.map((word, idx) => (
              <span key={`${idx}-${word}`}>
                <span className="rg-quote__word">{word}</span>
                {idx < words.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

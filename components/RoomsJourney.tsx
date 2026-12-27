"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import AnimatedContent from "@/components/AnimatedContent";
import { ExploreSection } from "@/components/ExploreSection";
import { studioSpaces } from "@/data/content";

const sets = studioSpaces.flatMap((space) => space.gallery);
const AUTO_ADVANCE_MS = 3000;
const SWIPE_THRESHOLD = 40;

export function RoomsJourney() {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % sets.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [index]);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    startX.current = e.clientX;
  }

  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (startX.current === null) return;
    const delta = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(delta) >= SWIPE_THRESHOLD) {
      setIndex((current) => (current + (delta < 0 ? 1 : -1) + sets.length) % sets.length);
    }
  }

  return (
    <>
      <ExploreSection />
      <section className="sets" aria-label="Sthalam studio gallery" aria-roledescription="carousel">
        <AnimatedContent distance={60} duration={0.8} ease="power3.out" stagger={0.08} threshold={0.15}>
          <div className="sets-caption">
            <p className="eyebrow">Sthalam Gallery</p>
            <h2>One studio, three sets</h2>
          </div>
        </AnimatedContent>
        <AnimatedContent distance={80} duration={0.9} ease="power3.out" threshold={0.1}>
          <div
            className="set-stage"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => { startX.current = null; }}
          >
            {sets.map((set, i) => (
              <Image key={set.src} src={set.src} alt={set.alt} aria-hidden={i !== index} data-active={i === index} fill sizes="100vw" draggable={false} />
            ))}
          </div>
        </AnimatedContent>
      </section>
    </>
  );
}

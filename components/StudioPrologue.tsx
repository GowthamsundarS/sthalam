"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { prologue, site, studioSpaces } from "@/data/content";

export function StudioPrologue() {
  const video = useRef<HTMLVideoElement>(null);
  const [tour, setTour] = useState<"cover" | "playing" | "paused" | "failed">("cover");
  const floor = studioSpaces[0];

  function toggleTour() {
    const player = video.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    void player.play().catch(() => {
      if (player.error) setTour("failed");
    });
  }

  return (
    <section id="hero" aria-labelledby="studio-name">
      <h1 id="studio-name" className="sr-only">{site.fullName} — Shooting floor and podcast studio in Kochi</h1>
      <span className="mobile-info">{site.hours}</span>
      <div className="logo-space" aria-hidden="true" />
      <div className="tour">
        <video
          ref={video}
          hidden={tour === "cover" || tour === "failed"}
          src={prologue.video}
          poster={prologue.image}
          aria-label={prologue.alt}
          playsInline
          preload="none"
          onPlay={() => setTour("playing")}
          onPause={() => setTour("paused")}
          onEnded={() => setTour("cover")}
          onError={() => setTour("failed")}
        />
        {tour !== "failed" && (
          <button className="tour-cover" type="button" onClick={toggleTour} aria-label={tour === "playing" ? "Pause studio tour" : "Play studio tour"}>
            {tour === "cover" && <Image src={floor.coverImage} alt={floor.coverAlt} fill preload sizes="100vw" quality={85} />}
            {tour !== "playing" && (
              <span className="tour-prompt">
                <span className="play-icon" aria-hidden="true" />
                Studio tour
              </span>
            )}
          </button>
        )}
        {tour === "failed" && <p role="alert">Unable to play the tour. <a href={prologue.video}>Open video</a></p>}
      </div>
    </section>
  );
}

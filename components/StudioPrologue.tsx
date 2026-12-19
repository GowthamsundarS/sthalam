"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { prologue, site, studioSpaces } from "@/data/content";

export function StudioPrologue() {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState(prologue.video);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const floor = studioSpaces[0];

  useEffect(() => {
    const small = window.matchMedia("(max-width: 680px)");
    const choose = () => {
      setSrc(small.matches ? prologue.videoMobile : prologue.video);
      setPlaying(false);
      setFailed(false);
    };
    choose();
    small.addEventListener("change", choose);
    return () => small.removeEventListener("change", choose);
  }, []);

  function playTour() {
    const player = video.current;
    if (!player || failed) return;
    if (playing) {
      player.pause();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    void player.play().catch(() => {
      setPlaying(false);
      if (player.error) setFailed(true);
    });
  }

  return (
    <section id="hero" aria-labelledby="studio-name">
      <h1 id="studio-name" className="sr-only">{site.fullName} — Shooting floor and podcast studio in Kochi</h1>
      <div className="logo-space" aria-hidden="true" />
      <button
        className={`tour${playing ? " is-playing" : ""}`}
        type="button"
        onClick={playTour}
        aria-label={playing ? "Pause studio tour" : failed ? "Studio tour unavailable" : "Play studio tour"}
      >
        <Image src={floor.coverImage} alt={floor.coverAlt} fill preload sizes="100vw" quality={85} />
        <video
          ref={video}
          className="tour-video"
          src={src}
          poster={prologue.image}
          aria-label={prologue.alt}
          playsInline
          preload="none"
          onEnded={(e) => {
            e.currentTarget.currentTime = 0;
            setPlaying(false);
          }}
          onError={() => {
            setFailed(true);
            setPlaying(false);
          }}
        />
        <span className="tour-prompt" aria-hidden="true">
          {failed ? "Tour unavailable" : (
            <>
              <span className="play-icon" aria-hidden="true" />
              Studio tour
            </>
          )}
        </span>
      </button>
    </section>
  );
}

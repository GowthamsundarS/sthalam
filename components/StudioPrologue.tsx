"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { prologue, site, studioSpaces } from "@/data/content";

export function StudioPrologue() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const floor = studioSpaces[0];

  function playTour() {
    dialog.current?.showModal();
    void video.current?.play().catch(() => {
      if (video.current?.error) setFailed(true);
    });
  }

  return (
    <section id="hero" aria-labelledby="studio-name">
      <h1 id="studio-name" className="sr-only">{site.fullName} — Shooting floor and podcast studio in Kochi</h1>
      <a href={site.mapHref} className="mobile-info" target="_blank" rel="noopener noreferrer">
        {site.location} &nbsp; · &nbsp; {site.hours}
      </a>
      <div className="logo-space" aria-hidden="true" />
      <button className="tour" type="button" onClick={playTour} aria-haspopup="dialog" aria-label="Play studio tour">
        <Image src={floor.coverImage} alt={floor.coverAlt} fill preload sizes="100vw" quality={85} />
        <span className="tour-prompt">
          <span className="play-icon" aria-hidden="true" />
          Studio tour
        </span>
      </button>
      <dialog ref={dialog} className="tour-dialog" aria-label="Sthalam studio tour" onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }} onClose={() => video.current?.pause()}>
        <button className="pill" type="button" onClick={() => dialog.current?.close()}>Close <span aria-hidden="true">×</span></button>
        {failed ? <p>Unable to play the tour. <a href={prologue.video}>Open video</a></p> : (
          <video ref={video} src={prologue.video} poster={prologue.image} aria-label={prologue.alt} controls playsInline preload="none" onError={() => setFailed(true)} />
        )}
      </dialog>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { roomsJourney, site, type RoomCategory } from "@/data/content";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export function ExploreSection() {
  const root = useRef<HTMLElement>(null);
  const [category, setCategory] = useState<RoomCategory>("all");

  const rooms = roomsJourney.photos;
  const filteredRooms = rooms.filter(
    (room) => category === "all" || room.category === category,
  );

  const countFor = (key: RoomCategory) =>
    key === "all" ? rooms.length : rooms.filter((room) => room.category === key).length;

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.from(".st-gallery__head > *, .st-gallery__bar", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const plates = gsap.utils.toArray<HTMLElement>(".st-room");

      plates.forEach((plate) => {
        const media = plate.querySelector(".st-room__media");
        const body = plate.querySelectorAll(".st-room__body > *");

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: "inset(0% 0% 100% 0%)", y: 22 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              y: 0,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: {
                trigger: plate,
                start: "top 86%",
                once: true,
              },
            },
          );
        }

        if (body.length) {
          gsap.fromTo(
            body,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.055,
              ease: "power3.out",
              scrollTrigger: {
                trigger: plate,
                start: "top 84%",
                once: true,
              },
            },
          );
        }
      });

      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [category], revertOnUpdate: true },
  );

  return (
    <section
      id="story"
      ref={root}
      className="st-gallery"
      data-theme="light"
      aria-labelledby="stage-heading"
    >
      <div className="st-gallery__shell">
        <header className="st-gallery__head">
          <p className="st-gallery__eyebrow">{roomsJourney.eyebrow}</p>

          <div className="st-gallery__masthead">
            <h2 id="stage-heading" className="st-gallery__title">
              The rooms,
              <br />
              <em>one roof.</em>
            </h2>

            <div className="st-gallery__intro">
              <p className="st-gallery__lede">{roomsJourney.body}</p>
              <p className="st-gallery__note">Vazhakkala, Kochi · 6 AM to 9 PM</p>
            </div>
          </div>
        </header>

        <div className="st-gallery__bar">
          <div className="st-gallery__filters" role="group" aria-label="Filter rooms by type">
            {roomsJourney.categories.map((item) => {
              const isActive = category === item.key;
              const count = countFor(item.key);

              return (
                <button
                  key={item.key}
                  type="button"
                  className={`st-gallery__filter${isActive ? " is-active" : ""}`}
                  aria-pressed={isActive}
                  onClick={() => setCategory(item.key)}
                >
                  <span>{item.label}</span>
                  <sup>{String(count).padStart(2, "0")}</sup>
                </button>
              );
            })}
          </div>

          <p className="st-gallery__status" aria-live="polite">
            {String(filteredRooms.length).padStart(2, "0")} of{" "}
            {String(rooms.length).padStart(2, "0")} spaces
          </p>
        </div>

        <ol className="st-gallery__list">
          {filteredRooms.map((room) => {
            const bookHref = `${site.whatsappHref}?text=${encodeURIComponent(
              `Hi Sthalam, I would like to book the ${room.text}.`,
            )}`;

            return (
              <li key={room.id} className="st-room">
                <figure className="st-room__media">
                  <div className="st-room__frame">
                    <Image
                      src={room.image}
                      alt={room.alt}
                      fill
                      sizes="(max-width: 899px) 100vw, 58vw"
                      className="st-room__img"
                    />
                  </div>

                  <figcaption className="st-room__stamp">
                    <span className="st-room__stampNum">{room.index}</span>
                    <span className="st-room__stampLabel">{room.categoryLabel}</span>
                  </figcaption>
                </figure>

                <div className="st-room__body">
                  <p className="st-room__kicker">
                    <span>{room.categoryLabel}</span>
                    <span aria-hidden="true">/</span>
                    <span>{room.metaRight}</span>
                  </p>

                  <h3 className="st-room__title">{room.text}</h3>
                  <p className="st-room__tagline">{room.tagline}</p>
                  <p className="st-room__desc">{room.description}</p>

                  <ul className="st-room__specs">
                    {room.specs.map((spec) => (
                      <li key={spec}>{spec}</li>
                    ))}
                  </ul>

                  <a
                    href={bookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="st-room__book"
                    aria-label={`Book ${room.text} on WhatsApp`}
                  >
                    <WhatsAppIcon />
                    <span>Book this space</span>
                    <span className="st-room__bookArrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

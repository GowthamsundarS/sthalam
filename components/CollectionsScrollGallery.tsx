"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { collections, site } from "@/data/content";
import { ScrollTrigger } from "@/lib/gsap";

const SPEED = 1; // horizontal px per vertical px scrolled
const SMOOTHING = 0.12; // 0.04 floaty, 0.15 snappy
const HOLD_END = 0.3; // extra scroll held on the last card (× viewport height)
const CURSOR_LERP = 0.22;
const PARALLAX = 0.09; // image drift inside each card (× card width)
const REVEAL_SPREAD = 0.55; // stagger between letters

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

const smooth = (edge0: number, edge1: number, value: number) => {
  const t = clamp((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

const hexToRgb = (hex: string): [number, number, number] => {
  const value = hex.replace("#", "");
  return [0, 2, 4].map((offset) =>
    parseInt(value.slice(offset, offset + 2), 16),
  ) as [number, number, number];
};

const mixRgb = (
  from: [number, number, number],
  to: [number, number, number],
  amount: number,
): [number, number, number] => [
  Math.round(from[0] + (to[0] - from[0]) * amount),
  Math.round(from[1] + (to[1] - from[1]) * amount),
  Math.round(from[2] + (to[2] - from[2]) * amount),
];

export function CollectionsScrollGallery() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const stage = root.querySelector<HTMLElement>(".st-collections__stage");
    const viewport = root.querySelector<HTMLElement>(
      ".st-collections__viewport",
    );
    const track = root.querySelector<HTMLElement>(".st-collections__track");
    const dot = root.querySelector<HTMLElement>(".st-collections__dot");
    if (!stage || !viewport || !track) return;

    const cardEls = Array.from(
      root.querySelectorAll<HTMLElement>(".st-collections__card"),
    );
    if (!cardEls.length) return;

    const cards = cardEls.map((el) => ({
      el,
      img: el.querySelector<HTMLImageElement>(".st-collections__img"),
      chars: Array.from(
        el.querySelectorAll<HTMLElement>(".st-collections__char"),
      ),
      lastReveal: -1,
      lastShift: Number.NaN,
    }));

    const colors = collections.items.map((item) => hexToRgb(item.bg));

    const reducedQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const mobileQuery = window.matchMedia("(max-width: 700px)");

    const resetCards = () => {
      cards.forEach((card) => {
        card.lastReveal = -1;
        card.lastShift = Number.NaN;
        card.chars.forEach((char) => {
          char.style.opacity = "";
          char.style.transform = "";
          char.style.filter = "";
        });
        if (card.img) card.img.style.transform = "";
      });
    };

    const resetRoot = () => {
      root.classList.remove("is-native", "has-cursor");
      root.style.height = "";
      track.style.transform = "";
      stage.style.backgroundColor = "";
      dot?.classList.remove("is-on", "is-hover");
      if (dot) dot.style.transform = "";
      resetCards();
    };

    /* ---------------- Native horizontal carousel (mobile / reduced motion) ---------------- */
    const setupNative = () => {
      root.classList.add("is-native");
      const reduced = reducedQuery.matches;

      let frame = 0;
      let pitch = 0;
      let cardWidth = 0;
      let firstCenter = 0;

      const measure = () => {
        cardWidth = cards[0].el.offsetWidth;
        pitch =
          cards.length > 1
            ? cards[1].el.offsetLeft - cards[0].el.offsetLeft
            : cardWidth;
        if (pitch <= 0) pitch = cardWidth;
        firstCenter = cards[0].el.offsetLeft + cardWidth / 2;
      };

      const paintLetters = (index: number, distance: number) => {
        const card = cards[index];

        if (reduced) {
          const opacity = distance < 0.5 ? "1" : "0";
          card.chars.forEach((char) => {
            char.style.opacity = opacity;
            char.style.transform = "none";
            char.style.filter = "none";
          });
          return;
        }

        const reveal = 1 - smooth(0.26, 0.68, distance);
        const rounded = Math.round(reveal * 1000) / 1000;
        if (rounded === card.lastReveal) return;
        card.lastReveal = rounded;

        const count = card.chars.length;
        for (let letter = 0; letter < count; letter += 1) {
          const local = easeOut(
            clamp(
              (rounded - (letter / count) * REVEAL_SPREAD) /
                (1 - REVEAL_SPREAD),
            ),
          );
          const style = card.chars[letter].style;
          style.opacity = String(local);
          style.transform = `translate3d(0,${(1 - local) * 38}%,0)`;
          style.filter =
            local < 0.999 ? `blur(${((1 - local) * 8).toFixed(2)}px)` : "none";
        }
      };

      const apply = () => {
        const center = viewport.scrollLeft + viewport.clientWidth / 2;
        const position = clamp(
          (center - firstCenter) / pitch,
          0,
          cards.length - 1,
        );

        const fromIndex = clamp(Math.floor(position), 0, cards.length - 1);
        const toIndex = Math.min(fromIndex + 1, cards.length - 1);
        const blend = smooth(0.3, 0.7, position - fromIndex);
        const rgb = mixRgb(colors[fromIndex], colors[toIndex], blend);
        stage.style.backgroundColor = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;

        for (let index = 0; index < cards.length; index += 1) {
          paintLetters(index, Math.abs(index - position));
        }
      };

      const schedule = () => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          apply();
        });
      };

      const onResize = () => {
        measure();
        apply();
        ScrollTrigger.refresh();
      };

      measure();
      apply();

      const initFrame = requestAnimationFrame(() => {
        measure();
        apply();
        ScrollTrigger.refresh();
      });

      viewport.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", onResize);

      return () => {
        cancelAnimationFrame(frame);
        cancelAnimationFrame(initFrame);
        viewport.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", onResize);
      };
    };

    /* ---------------- Pinned horizontal gallery (desktop) ---------------- */
    const setupPinned = () => {
      let pitch = 0;
      let cardWidth = 0;
      let travel = 0;
      let scrollLength = 1;
      let sectionTop = 0;
      let viewportHeight = 0;
      let target = 0;
      let current = 0;
      let running = false;
      let visible = true;
      let rafId = 0;
      let resizeFrame = 0;
      let initFrame = 0;
      let refreshFrame = 0;

      const readScroll = () => {
        if (scrollLength <= 0 || pitch <= 0) return 0;
        const units = travel / pitch;
        return clamp((window.scrollY - sectionTop) / scrollLength) * units;
      };

      const render = () => {
        track.style.transform = `translate3d(${-current * pitch}px,0,0)`;

        const fromIndex = clamp(Math.floor(current), 0, cards.length - 1);
        const toIndex = Math.min(fromIndex + 1, cards.length - 1);
        const blend = smooth(0.3, 0.7, current - fromIndex);
        const rgb = mixRgb(colors[fromIndex], colors[toIndex], blend);
        stage.style.backgroundColor = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;

        for (let index = 0; index < cards.length; index += 1) {
          const card = cards[index];
          const signed = index - current;
          const distance = Math.abs(signed);

          if (card.img && distance < 3.2) {
            const shift = Number(
              (signed * cardWidth * PARALLAX).toFixed(2),
            );
            if (shift !== card.lastShift) {
              card.img.style.transform = `translate3d(${shift}px,0,0) scale(1.18)`;
              card.lastShift = shift;
            }
          }

          const reveal = 1 - smooth(0.26, 0.68, distance);
          const rounded = Math.round(reveal * 1000) / 1000;
          if (rounded === card.lastReveal) continue;
          card.lastReveal = rounded;

          const count = card.chars.length;
          for (let letter = 0; letter < count; letter += 1) {
            const local = easeOut(
              clamp(
                (rounded - (letter / count) * REVEAL_SPREAD) /
                  (1 - REVEAL_SPREAD),
              ),
            );
            const style = card.chars[letter].style;
            style.opacity = String(local);
            style.transform = `translate3d(0,${(1 - local) * 38}%,0)`;
            style.filter =
              local < 0.999
                ? `blur(${((1 - local) * 8).toFixed(2)}px)`
                : "none";
          }
        }
      };

      const loop = () => {
        const diff = target - current;
        current = Math.abs(diff) < 0.0004 ? target : current + diff * SMOOTHING;
        render();

        if (visible && Math.abs(target - current) > 0.0004) {
          rafId = requestAnimationFrame(loop);
        } else {
          running = false;
        }
      };

      const kick = () => {
        if (running || !visible) return;
        running = true;
        rafId = requestAnimationFrame(loop);
      };

      const measure = () => {
        viewportHeight = window.innerHeight;
        cardWidth = cards[0].el.offsetWidth;
        pitch =
          cards.length > 1
            ? cards[1].el.offsetLeft - cards[0].el.offsetLeft
            : cardWidth;
        if (pitch <= 0) pitch = cardWidth;
        travel = pitch * (cards.length - 1);
        scrollLength = Math.max(
          1,
          travel / SPEED + viewportHeight * HOLD_END,
        );

        const height = `${Math.round(scrollLength + viewportHeight)}px`;
        if (root.style.height !== height) root.style.height = height;

        sectionTop = root.getBoundingClientRect().top + window.scrollY;
        target = readScroll();
        current = target;
        render();

        // This section's height drives everything below it, so let GSAP
        // recompute the triggers in ParallaxPlate and ClosingPlate.
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
      };

      const onScroll = () => {
        target = readScroll();
        kick();
      };

      const onResize = () => {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(measure);
      };

      const observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible) kick();
        },
        { rootMargin: "20% 0px" },
      );

      initFrame = requestAnimationFrame(measure);
      observer.observe(root);
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);
      window.addEventListener("load", measure);

      // Custom cursor dot (pointer devices only)
      let pointerX = 0;
      let pointerY = 0;
      let dotX = 0;
      let dotY = 0;
      let dotRunning = false;
      let dotRaf = 0;

      const dotLoop = () => {
        dotX += (pointerX - dotX) * CURSOR_LERP;
        dotY += (pointerY - dotY) * CURSOR_LERP;
        if (dot) dot.style.transform = `translate3d(${dotX}px,${dotY}px,0)`;

        if (Math.abs(pointerX - dotX) + Math.abs(pointerY - dotY) > 0.1) {
          dotRaf = requestAnimationFrame(dotLoop);
        } else {
          dotRunning = false;
        }
      };

      const handlePointerMove = (event: PointerEvent) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!dot) return;

        if (!dot.classList.contains("is-on")) {
          dotX = pointerX;
          dotY = pointerY;
          dot.classList.add("is-on");
        }
        if (!dotRunning) {
          dotRunning = true;
          dotRaf = requestAnimationFrame(dotLoop);
        }
      };

      const handlePointerLeave = () => {
        dot?.classList.remove("is-on");
        dot?.classList.remove("is-hover");
      };

      const linkHoverHandlers = cards.map((card) => {
        const enter = () => dot?.classList.add("is-hover");
        const leave = () => dot?.classList.remove("is-hover");
        card.el.addEventListener("pointerenter", enter);
        card.el.addEventListener("pointerleave", leave);
        return { enter, leave };
      });

      const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)",
      ).matches;

      if (canHover) {
        root.classList.add("has-cursor");
        root.addEventListener("pointermove", handlePointerMove);
        root.addEventListener("pointerleave", handlePointerLeave);
      }

      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("load", measure);
        root.removeEventListener("pointermove", handlePointerMove);
        root.removeEventListener("pointerleave", handlePointerLeave);
        cancelAnimationFrame(rafId);
        cancelAnimationFrame(resizeFrame);
        cancelAnimationFrame(initFrame);
        cancelAnimationFrame(refreshFrame);
        cancelAnimationFrame(dotRaf);

        cardEls.forEach((el, index) => {
          el.removeEventListener(
            "pointerenter",
            linkHoverHandlers[index].enter,
          );
          el.removeEventListener(
            "pointerleave",
            linkHoverHandlers[index].leave,
          );
        });
      };
    };

    /* ---------------- Mode switching ---------------- */
    let cleanupMode: (() => void) | null = null;

    const chooseMode = () => {
      cleanupMode?.();
      cleanupMode = null;
      resetRoot();
      viewport.scrollLeft = 0;

      if (reducedQuery.matches || mobileQuery.matches) {
        cleanupMode = setupNative();
      } else {
        cleanupMode = setupPinned();
      }
    };

    chooseMode();

    const onModeChange = () => chooseMode();
    mobileQuery.addEventListener("change", onModeChange);
    reducedQuery.addEventListener("change", onModeChange);

    return () => {
      mobileQuery.removeEventListener("change", onModeChange);
      reducedQuery.removeEventListener("change", onModeChange);
      cleanupMode?.();
      resetRoot();
    };
  }, []);

  return (
    <section
      id="collections"
      ref={rootRef}
      className="st-collections"
      aria-labelledby="collections-heading"
    >
      <div className="st-collections__stage">
        <h2 id="collections-heading" className="st-collections__eyebrow">
          {collections.eyebrow}
        </h2>

        <div className="st-collections__viewport">
          <div className="st-collections__track" role="list">
            {collections.items.map((item) => {
              const href = `${site.whatsappHref}?text=${encodeURIComponent(
                `Hi Sthalam, I would like to book the ${item.bookLabel}.`,
              )}`;

              return (
                <a
                  key={item.id}
                  className="st-collections__card"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="listitem"
                  aria-label={`Book the ${item.bookLabel} on WhatsApp`}
                >
                  <div className="st-collections__media">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 700px) 62vw, 24vw"
                      className="st-collections__img"
                      draggable={false}
                    />
                  </div>

                  <h3 className="st-collections__title" aria-hidden="true">
                    {[...item.title].map((char, charIndex) => (
                      <span
                        key={charIndex}
                        className={`st-collections__char${
                          charIndex >= item.italic[0] &&
                          charIndex < item.italic[1]
                            ? " is-italic"
                            : ""
                        }`}
                      >
                        {char}
                      </span>
                    ))}
                  </h3>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="st-collections__dot" aria-hidden="true">
        <i />
      </div>
    </section>
  );
}

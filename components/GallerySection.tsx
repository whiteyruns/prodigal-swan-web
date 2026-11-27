"use client";

import { useRef } from "react";
import { SectionHeader } from "./SectionHeader";

type Photo = {
  shape: "default" | "tall" | "wide";
  title: string;
  meta: string;
  src: string;
  alt: string;
};

const photos: Photo[] = [
  {
    shape: "wide",
    title: "Sundown",
    meta: "BRC 2024",
    src: "/images/gallery-golden-hour.jpg",
    alt: "The Swan's crowned head in silhouette against a hazy desert sun.",
  },
  {
    shape: "wide",
    title: "After dark · Playa",
    meta: "LED run",
    src: "/images/gallery-vegas-leds.jpg",
    alt: "The Swan's white LED wings glowing on the open playa at night.",
  },
  {
    shape: "tall",
    title: "Crown · Plume",
    meta: "Propane",
    src: "/images/gallery-crown-flame.jpg",
    alt: "The crown flame firing at dusk, riders on the Swan's back.",
  },
  {
    shape: "default",
    title: "Man burn",
    meta: "BRC 2024",
    src: "/images/gallery-festival.jpg",
    alt: "A crowd of riders in costume packed onto the Swan at night.",
  },
  {
    shape: "wide",
    title: "Esplanade · Sunrise",
    meta: "BRC 2025",
    src: "/images/gallery-esplanade.jpg",
    alt: "Sunrise over the Black Rock playa and the city's edge.",
  },
  {
    shape: "tall",
    title: "Playa",
    meta: "BRC 2025",
    src: "/images/gallery-workshop.jpg",
    alt: "The Swan lit blue among other art cars at a night event.",
  },
  {
    shape: "default",
    title: "Whiteout · Still rolling",
    meta: "Dust",
    src: "/images/gallery-whiteout.jpg",
    alt: "The Swan parked under a storm sky on the playa, wings lit.",
  },
];

const shapeClass: Record<Photo["shape"], string> = {
  default: "aspect-[4/5] w-[min(72vw,480px)]",
  tall: "aspect-[3/5] w-[min(60vw,400px)]",
  wide: "aspect-[5/4] w-[min(86vw,640px)]",
};

export function GallerySection() {
  const railRef = useRef<HTMLDivElement | null>(null);

  function scroll(dir: -1 | 1) {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.min(rail.clientWidth * 0.8, 600);
    rail.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  return (
    <section
      id="gallery"
      data-theme="night"
      className="overflow-hidden border-t-2 border-weld py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1344px] px-6 md:px-12">
        <SectionHeader
          num="04"
          kicker="Field notes"
          title={
            <>
              In the wild,
              <br />
              at <em>full chat.</em>
            </>
          }
          side="The Swan in Vegas, on the Black Rock playa, and at every festival in between. Drag, swipe, or use the arrows."
        />
      </div>

      <div
        ref={railRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-3 md:px-12 [scrollbar-color:var(--color-flame)_var(--color-plate)] [scrollbar-width:thin]"
      >
        {photos.map((photo) => (
          <figure
            key={photo.src}
            className={[
              "relative m-0 flex-none snap-start border-2 border-weld bg-plate",
              shapeClass[photo.shape],
            ].join(" ")}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="block h-full w-full object-cover"
            />
            <figcaption className="absolute bottom-0 left-0 flex gap-3 bg-ink px-2 py-1 font-mono text-[12px] uppercase leading-4 tracking-[0.12em] text-ground">
              <span>{photo.title}</span>
              <span aria-hidden>·</span>
              <span>{photo.meta}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mx-auto flex max-w-[1344px] flex-wrap items-center justify-between gap-6 px-6 pt-8 md:px-12">
        <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
          {photos.length} frames · drag or arrow
        </span>
        <div className="flex gap-3">
          <button type="button" aria-label="Previous photo" onClick={() => scroll(-1)} className="btn btn-secondary !px-4">
            <span aria-hidden className="font-mono">←</span>
          </button>
          <button type="button" aria-label="Next photo" onClick={() => scroll(1)} className="btn btn-secondary !px-4">
            <span aria-hidden className="font-mono">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

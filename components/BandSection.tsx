type Props = {
  quote: React.ReactNode; // stencil line; wrap the punchline in <em>
  caption: string; // stamped slug, e.g. "Playa · Burning Man"
  image: string; // photo path
  alt: string;
};

/** Full-bleed photo break. Photo as shot; the line sits on an ink plate, never on a gradient. */
export function BandSection({ quote, caption, image, alt }: Props) {
  return (
    <section className="relative border-y-2 border-weld bg-plate">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image}
        alt={alt}
        className="block h-[60vh] min-h-[420px] w-full object-cover"
      />
      <div
        data-theme="night"
        className="absolute bottom-0 left-0 max-w-[min(92vw,760px)] border-r-2 border-t-2 border-weld px-6 py-5 md:px-8 md:py-6"
      >
        <p
          className="font-stencil font-black uppercase text-ink [&_em]:not-italic [&_em]:text-flame-text"
          style={{ fontSize: "clamp(32px, 4.4vw, 60px)", lineHeight: 0.92 }}
        >
          {quote}
        </p>
        <p className="mt-3 font-mono text-[12px] uppercase leading-4 tracking-[0.12em] text-muted">
          {caption}
        </p>
      </div>
    </section>
  );
}

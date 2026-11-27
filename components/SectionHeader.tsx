import { Reveal } from "./Reveal";

type Props = {
  num: string; // e.g. "01"
  kicker: string; // e.g. "Origin"
  /** Wrap the punchline word(s) in <em> to set them in flame-text. */
  title: React.ReactNode;
  side?: React.ReactNode; // optional right-hand paragraph
  as?: "h1" | "h2";
};

/** StencilHeading: stamped mono slug + seam rule, then the stencil title. */
export function SectionHeader({ num, kicker, title, side, as = "h2" }: Props) {
  const Tag = as;
  return (
    <div className="mb-12 grid gap-8 md:mb-16">
      <Reveal>
        <div className="flex items-center gap-3 font-mono text-[12px] uppercase leading-4 tracking-[0.12em] text-muted">
          <span>
            {num} / {kicker}
          </span>
          <span aria-hidden className="h-px flex-1 bg-seam" />
        </div>
      </Reveal>
      <div className="flex flex-wrap items-end justify-between gap-8">
        <Reveal>
          <Tag
            className="font-stencil font-black uppercase text-ink [&_em]:not-italic [&_em]:text-flame-text"
            style={{ fontSize: "clamp(48px, 8vw, 104px)", lineHeight: 0.88 }}
          >
            {title}
          </Tag>
        </Reveal>
        {side && (
          <Reveal>
            <p className="max-w-[400px] text-[17px] leading-[27px] text-muted">
              {side}
            </p>
          </Reveal>
        )}
      </div>
    </div>
  );
}

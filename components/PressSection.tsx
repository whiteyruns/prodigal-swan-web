import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

type Clip = {
  outlet: string;
  year: string;
  headline: string; // verbatim, as published
  href?: string; // add the article URL when you have it
};

const clips: Clip[] = [
  {
    outlet: "Forbes",
    year: "2022",
    headline: "Burning Man’s Outrageous Mutant Vehicles Of The Future",
  },
  {
    outlet: "SFGate",
    year: "2019",
    headline: "Burning Man’s 2019 Mutant Vehicles",
  },
  {
    outlet: "From the Playa",
    year: "2025",
    headline: "The Prodigal Swan: Our Fire-Spitting Tyrant",
  },
];

function Ticket({ clip }: { clip: Clip }) {
  const body = (
    <>
      <div className="flex justify-between gap-3 border-b-2 border-dashed border-weld px-4 py-3 font-mono text-[12px] uppercase leading-4 tracking-[0.12em] text-muted">
        <span>{clip.outlet}</span>
        <span>{clip.year}</span>
      </div>
      <p className="m-0 p-4 font-display text-[30px] font-extrabold leading-none text-ink">
        {clip.headline}
      </p>
      {clip.href && (
        <div className="mt-auto border-t border-seam px-4 py-3 font-condensed text-[14px] font-semibold uppercase leading-[17px] tracking-[0.1em] text-ink">
          Read it <span aria-hidden className="font-mono">→</span>
        </div>
      )}
    </>
  );
  const cls = "flex h-full flex-col border-2 border-weld bg-surface text-ink no-underline";
  return clip.href ? (
    <a href={clip.href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:shadow-[var(--shadow-bench)]`}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function PressSection() {
  return (
    <section id="press" className="border-t-2 border-weld px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1344px]">
        <SectionHeader
          num="05"
          kicker="Press"
          title={
            <>
              They wrote <em>it down.</em>
            </>
          }
        />
        <Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {clips.map((c) => (
              <Ticket key={c.outlet} clip={c} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

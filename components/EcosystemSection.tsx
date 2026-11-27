import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

type EcoCard = {
  href: string;
  pretitle: string;
  title: string;
  tag: string;
  body: string;
  when: string;
  go: string;
  image: string;
  alt: string;
};

const cards: EcoCard[] = [
  {
    href: "https://www.swanforestcamp.com",
    pretitle: "Burning Man 2026 · Aug 30 – Sep 7",
    title: "Swan Forest Camp",
    tag: "Two art cars, one camp, Black Rock City.",
    body: "The Swan and the Forest, parked next to each other for the week. Fire and trees. Bring your own dust mask.",
    when: "Black Rock City · 6:00 & G",
    go: "swanforestcamp.com",
    image: "/images/swanforest.jpg",
    alt: "The Swan, wings lit green, parked beside ForestHouse's glowing white trees at night.",
  },
  {
    href: "https://foresthou.se",
    pretitle: "Partner mutant vehicle",
    title: "ForestHouse",
    tag: "A glowing two-story forest mutant vehicle.",
    body: "Our partner art car. Walks softer than the Swan, climbs higher, and lights up like a canopy at dusk. Together we are loud and quiet at the same time.",
    when: "Two stories · Bioluminescent",
    go: "foresthou.se",
    image: "/images/foresthouse.jpg",
    alt: "ForestHouse at night: white tree-shaped columns lit blue around a two-story deck.",
  },
];

export function EcosystemSection() {
  return (
    <section id="ecosystem" className="border-t-2 border-weld px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1344px]">
        <SectionHeader
          num="06"
          kicker="Where to find us"
          title={
            <>
              Where to <em>find us.</em>
            </>
          }
          side="The Swan doesn't roll alone. Two homes, two collaborators, one weeklong heat-haze. If you're heading to the desert, here's where we'll be."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <Reveal key={card.href}>
              <a
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col border-2 border-weld bg-surface text-ink no-underline transition-shadow hover:shadow-[var(--shadow-bench)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  className="block aspect-[16/9] w-full border-b-2 border-weld object-cover"
                />
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <span className="font-mono text-[12px] uppercase leading-4 tracking-[0.12em] text-muted">
                    {card.pretitle}
                  </span>
                  <span className="font-display text-[40px] font-black uppercase leading-[0.95]">
                    {card.title}
                  </span>
                  <span className="text-[19px] font-medium leading-[28px]">{card.tag}</span>
                  <span className="text-[15px] leading-[24px] text-muted">{card.body}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-seam px-6 py-4 font-mono text-[12px] uppercase leading-4 tracking-[0.12em]">
                  <span className="text-muted">{card.when}</span>
                  <span className="text-flame-text">
                    {card.go} <span aria-hidden>→</span>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

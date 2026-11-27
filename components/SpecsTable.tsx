import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";

type Spec = {
  num: string;
  label: string;
  value: React.ReactNode;
  note: string;
};

const unit = "ml-1 font-mono text-[15px] font-medium normal-case tracking-normal text-muted";

const specs: Spec[] = [
  {
    num: "01",
    label: "Dimensions",
    value: (
      <>
        6 × 16 × 12<span className={unit}>ft</span>
      </>
    ),
    note: "Wide enough for the lane. Tall enough for the photo.",
  },
  {
    num: "02",
    label: "Base vehicle",
    value: (
      <>
        1996 Taylor-Dunn<span className={unit}>B248</span>
      </>
    ),
    note: "The cargo mover that started it all. Still moves cargo. Different cargo now.",
  },
  {
    num: "03",
    label: "Weight & capacity",
    value: (
      <>
        10,000<span className={unit}>lb</span>
      </>
    ),
    note: "4,000 lb load. Curb weight of a small school bus. Can carry a sound rig and a bar.",
  },
  {
    num: "04",
    label: "Power",
    value: (
      <>
        2 × 500<span className={unit}>Ah</span>
      </>
    ),
    note: "Two 500Ah battery packs for drive and lights. Onboard propane for fire.",
  },
  {
    num: "05",
    label: "Lighting",
    value: (
      <>
        200<span className={unit}>m LED</span>
      </>
    ),
    note: "Two hundred meters of addressable LED, sequenced live or to soundtrack.",
  },
  {
    num: "06",
    label: "Fire effects",
    value: <>Crown flame</>,
    note: "Propane crown effect. Always operated by a certified fire effects technician.",
  },
];

export function SpecsTable() {
  return (
    <section id="specs" className="border-t-2 border-weld px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1344px]">
        <SectionHeader
          num="02"
          kicker="Hardware"
          title={
            <>
              The build, by
              <br />
              <em>the numbers.</em>
            </>
          }
          side="Six honest specs for the engineer in your safety officer. The Swan is heavy, electric underneath, and runs propane on top. Everything else is showmanship."
        />

        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {specs.map((s) => (
              <div key={s.num} className="plate flex min-h-[240px] flex-col p-6">
                <span className="rivets" aria-hidden />
                <p className="mb-4 flex justify-between border-b-2 border-weld pb-3 font-mono text-[12px] uppercase leading-4 tracking-[0.12em] text-muted">
                  <span>{s.label}</span>
                  <span>{s.num}</span>
                </p>
                <div className="font-display text-[44px] font-black uppercase leading-[0.95] text-ink md:text-[52px]">
                  {s.value}
                </div>
                <p className="mt-auto pt-4 text-[14px] leading-[21px] text-muted">{s.note}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

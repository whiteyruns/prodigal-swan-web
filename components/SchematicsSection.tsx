import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";
import { Placard } from "./Placard";

/*
  Fire-system drawings, blueprint style. Every stroke and label is a token
  colour so the drawings re-theme. Component names only: ratings (tank size,
  regulator pressure, solenoid voltage, plume height) stay off the site until
  the fire operator confirms them.
*/

const ln = "fill-none stroke-blueprint [stroke-width:1.5]";
const hot = "fill-none stroke-flame-text [stroke-width:2]";
const tx = "fill-blueprint font-mono text-[11px] font-medium tracking-[0.08em]";
const lbl = "fill-ink font-condensed text-[14px] font-bold tracking-[0.06em]";

function SideProfileSVG() {
  return (
    <svg
      viewBox="0 0 600 280"
      className="block h-auto w-full"
      role="img"
      aria-label="Side profile of the Prodigal Swan: crown flame at the head, propane tank onboard, LED along the body, Taylor-Dunn B248 chassis."
    >
      <line className={`${ln} [stroke-dasharray:2_4]`} x1="20" y1="240" x2="580" y2="240" />
      <rect className={ln} x="120" y="200" width="380" height="40" />
      <circle className={ln} cx="170" cy="248" r="14" />
      <circle className={ln} cx="450" cy="248" r="14" />
      <path className={ln} d="M150 200 Q170 130 240 110 Q330 95 380 105 Q420 112 440 130 Q445 145 430 160 Q420 170 410 200 Z" />
      <path className={ln} d="M430 130 Q470 90 460 50 Q455 30 440 30 Q425 30 425 50 Q425 75 410 95" />
      <ellipse className={ln} cx="425" cy="40" rx="22" ry="14" />
      <path className={hot} d="M425 27 Q418 12 425 4 Q432 12 434 18 Q437 10 440 6 Q442 16 444 24" />
      <rect className={ln} x="240" y="210" width="60" height="22" />
      <path className={`${hot} [stroke-dasharray:4_4]`} d="M280 210 Q310 180 360 150 Q400 120 425 35" />
      <path className={`${ln} [stroke-dasharray:1_4]`} d="M155 195 Q200 135 280 115 Q360 100 425 110" />

      <line className={ln} x1="447" y1="44" x2="478" y2="78" />
      <text className={tx} x="476" y="92">A · CROWN FLAME</text>
      <line className={ln} x1="270" y1="221" x2="270" y2="262" />
      <text className={tx} x="220" y="274">B · PROPANE · ONBOARD</text>
      <line className={ln} x1="240" y1="115" x2="115" y2="80" />
      <text className={tx} x="20" y="74">C · 200 M ADDRESSABLE LED</text>
      <line className={ln} x1="170" y1="234" x2="80" y2="220" />
      <text className={tx} x="20" y="214">D · TAYLOR-DUNN B248</text>
      <text className={tx} x="20" y="227">1996 · ELECTRIC DRIVE</text>
    </svg>
  );
}

function PlumbingSVG() {
  return (
    <svg
      viewBox="0 0 600 260"
      className="block h-auto w-full"
      role="img"
      aria-label="Propane flow, left to right: tank, regulator, normally-closed solenoid, crown effect. The solenoid opens only on the operator's dead-man switch."
    >
      <text className={tx} x="20" y="34">FLOW · LEFT TO RIGHT · MANUAL TRIGGER REQUIRED</text>
      <rect className={ln} x="30" y="90" width="90" height="70" />
      <text className={lbl} x="75" y="130" textAnchor="middle">PROPANE</text>
      <rect className={ln} x="170" y="105" width="110" height="40" />
      <text className={lbl} x="225" y="130" textAnchor="middle">REGULATOR</text>
      <rect className={ln} x="330" y="105" width="110" height="40" />
      <text className={lbl} x="385" y="130" textAnchor="middle">SOLENOID</text>
      <text className={tx} x="385" y="163" textAnchor="middle">NORMALLY CLOSED</text>
      <circle className={hot} cx="530" cy="125" r="38" />
      <text className={lbl} x="530" y="122" textAnchor="middle">CROWN</text>
      <text className={lbl} x="530" y="138" textAnchor="middle">EFFECT</text>
      <path className={ln} d="M120 125H170M280 125H330M440 125H492" />
      <path className={ln} d="M162 121l8 4-8 4M322 121l8 4-8 4M484 121l8 4-8 4" />
      <rect className={`${ln} [stroke-dasharray:4_4]`} x="330" y="200" width="110" height="36" />
      <text className={lbl} x="385" y="223" textAnchor="middle">DEAD-MAN</text>
      <path className={`${ln} [stroke-dasharray:4_4]`} d="M385 200V170" />
      <text className="fill-flame-text font-mono text-[11px] font-medium tracking-[0.08em]" x="452" y="223">
        CERT. OPERATOR ONLY
      </text>
    </svg>
  );
}

type Sheet = {
  dwg: string;
  title: string;
  sheet: string;
  svg: React.ReactNode;
  block: { k: string; v: string }[];
};

const sheets: Sheet[] = [
  {
    dwg: "PS-001",
    title: "Side profile · fire layout",
    sheet: "1 of 2",
    svg: <SideProfileSVG />,
    block: [
      { k: "Fuel", v: "Propane" },
      { k: "Effect", v: "Crown flame" },
      { k: "Operator", v: "Certified" },
    ],
  },
  {
    dwg: "PS-002",
    title: "Propane plumbing · flow",
    sheet: "2 of 2",
    svg: <PlumbingSVG />,
    block: [
      { k: "Valve", v: "Solenoid, N.C." },
      { k: "Trigger", v: "Dead-man" },
      { k: "Operator", v: "Certified" },
    ],
  },
];

export function SchematicsSection() {
  return (
    <section id="schematics" className="border-t-2 border-weld px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1344px]">
        <SectionHeader
          num="03"
          kicker="Engineering"
          title={
            <>
              Yes, the <em>fire is</em>
              <br />
              actually plumbed.
            </>
          }
          side={
            <>
              For event coordinators, fire marshals, and anyone whose job
              description includes the words &ldquo;liability waiver.&rdquo;
              Full schematics, propane routing, and certified-op sign-off
              available on request.
            </>
          }
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {sheets.map((s) => (
            <Reveal key={s.dwg} className="min-w-0">
              <figure className="m-0 border-2 border-blueprint bg-surface">
                <div className="overflow-x-auto p-4 md:p-6">
                  <div className="min-w-[540px]">{s.svg}</div>
                </div>
                <figcaption className="grid grid-cols-2 border-t-2 border-blueprint sm:grid-cols-[2fr_1fr_1fr]">
                  <div className="col-span-2 border-b border-blueprint px-3 py-2 sm:col-span-1 sm:border-b-0">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-blueprint">Title</span>
                    <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">{s.title}</span>
                  </div>
                  <div className="border-l border-blueprint px-3 py-2 max-sm:border-l-0">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-blueprint">Dwg</span>
                    <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">{s.dwg}</span>
                  </div>
                  <div className="border-l border-blueprint px-3 py-2">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-blueprint">Sheet</span>
                    <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">{s.sheet}</span>
                  </div>
                  {s.block.map((b, i) => (
                    <div
                      key={b.k}
                      className={`border-t border-blueprint px-3 py-2 ${i === 0 ? "" : "border-l"} ${i === 0 ? "max-sm:col-span-2" : ""}`}
                    >
                      <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-blueprint">{b.k}</span>
                      <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-ink">{b.v}</span>
                    </div>
                  ))}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <Placard
            variant="danger"
            className="max-w-[460px]"
            fine="Fire effects run only with a certified operator on the dead-man switch."
          >
            Open flame. Keep clear of the crown.
          </Placard>
        </Reveal>
      </div>
    </section>
  );
}

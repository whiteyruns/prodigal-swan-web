import { Reveal } from "./Reveal";
import { BookingForm } from "./BookingForm";

const includes = [
  { t: "Trained driver for the full event", b: "Incl." },
  { t: "Certified fire operator and propane", b: "Incl." },
  { t: "Full LED light show, programmed to your event", b: "Incl." },
  { t: "Sound system with DJ input", b: "Incl." },
  { t: "Transport to and from the venue", b: "Incl." },
  { t: "Insurance and permitting", b: "On request" },
];

export function BookingCard() {
  return (
    <>
      <div className="hazard-band" aria-hidden />
      <section id="booking" className="px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-[1344px] items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <Reveal>
              <div className="flex items-center gap-3 font-mono text-[12px] uppercase leading-4 tracking-[0.12em] text-muted">
                <span>07 / Booking</span>
                <span aria-hidden className="h-px flex-1 bg-seam" />
              </div>
              <h2
                className="mb-6 mt-8 font-stencil font-black uppercase text-ink"
                style={{ fontSize: "clamp(56px, 9vw, 128px)", lineHeight: 0.86 }}
              >
                Hire the
                <br />
                <span className="text-flame-text">swan.</span>
              </h2>
              <p className="mb-10 max-w-[52ch] text-[21px] font-medium leading-[31px] text-ink">
                Festivals, parades, brand activations, film shoots, weddings
                that have given up on subtle. Vegas-based, willing to travel,
                terms negotiable for anything weirder than the list.
              </p>
            </Reveal>
            <Reveal>
              <BookingForm />
            </Reveal>
          </div>

          <Reveal>
            <div className="border-2 border-weld bg-surface shadow-[var(--shadow-bench)]">
              <div className="flex justify-between gap-3 border-b-2 border-dashed border-weld px-4 py-3 font-mono text-[12px] uppercase leading-4 tracking-[0.12em] text-muted">
                <span>Work order · Booking</span>
                <span>Las Vegas NV</span>
              </div>
              <div className="p-4 md:p-6">
                <div className="font-display text-[64px] font-black leading-[0.9] text-ink">$5,000</div>
                <p className="mb-5 mt-1 font-mono text-[15px] font-medium uppercase leading-[22px] text-muted">
                  Per event · 6 hours
                </p>
                <ul className="m-0 list-none p-0">
                  {includes.map((row) => (
                    <li
                      key={row.t}
                      className="grid grid-cols-[18px_1fr_auto] items-center gap-3 border-b border-seam py-2 text-[15px] leading-[22px] text-ink last:border-b-0"
                    >
                      <span className="check-box" aria-hidden />
                      <span>{row.t}</span>
                      <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
                        {row.b}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

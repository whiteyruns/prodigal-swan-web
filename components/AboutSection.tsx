import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./Reveal";
import { SpecPlate, PlateRow } from "./SpecPlate";
import { Placard } from "./Placard";

const ledger = [
  { k: "Designation", v: "Mutant vehicle" },
  { k: "Born", v: "2016" },
  { k: "Built by", v: "Dust to Dust" },
  { k: "Home", v: "Las Vegas, NV" },
  { k: "Annual pilgrimage", v: "Black Rock" },
  { k: "Status", v: "Bookable" },
];

export function AboutSection() {
  return (
    <section id="about" className="border-t-2 border-weld px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1344px]">
        <SectionHeader
          num="01"
          kicker="Origin"
          title={
            <>
              Born twice.
              <br />
              <em>Burned both times.</em>
            </>
          }
          side="A 2016 fire-breathing mechaswan welded onto a 1996 Taylor-Dunn cargo mover. Built by the Dust to Dust Collective out of Oakland. Lives in Vegas. Returns to the playa annually to shed its skin."
        />

        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <div className="[&_strong]:font-semibold">
              <p className="mb-8 max-w-[52ch] text-[21px] font-medium leading-[31px] text-ink">
                Before there was a swan, there was{" "}
                <strong>Beezus Christ Supercar</strong> — a hot-rodded golf
                cart with too much chrome and not enough sense. Beezus broke.
                Beezus burned. Beezus had it coming.
              </p>

              <p className="mb-6 max-w-[60ch] text-[17px] leading-[27px] text-ink">
                Out of those ashes, in the spring of 2016, the Dust to Dust
                Collective stripped the cargo mover to its frame, welded a
                16-foot mechaswan on top, plumbed a propane crown into its
                skull, and laced 200 meters of programmable LED through its
                feathers. They named it Prodigal because it kept coming home
                and Swan because the silhouette demanded it.
              </p>

              <p className="mb-10 max-w-[60ch] text-[17px] leading-[27px] text-ink">
                Now it lives in <strong>Las Vegas</strong>. It sleeps in a
                warehouse off the Strip and wakes up for festivals, parades,
                brand activations, film shoots, and the kind of private
                bookings where someone needs a ten-thousand-pound mood-setter
                to roll into the room and exhale fire on cue. Every August it
                points itself at the Black Rock Desert, sheds another skin,
                and comes back changed.
              </p>

              <Placard
                variant="caution"
                className="max-w-[440px]"
                fine="— overheard, 4:30am, Esplanade & 7:30"
              >
                A cargo mover&rsquo;s midlife crisis turned playa legend.
              </Placard>

              <p className="mt-10 font-stencil text-[48px] font-black uppercase leading-[0.9] text-ink">
                We broke it. We fixed it.{" "}
                <span className="text-flame-text">Now duck.</span>
              </p>
            </div>
          </Reveal>

          <aside className="lg:sticky lg:top-28">
            <Reveal>
              <SpecPlate serial="Prodigal Swan · S/N 2016 · Las Vegas NV">
                {ledger.map((row) => (
                  <PlateRow key={row.k} k={row.k} v={row.v} />
                ))}
              </SpecPlate>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}

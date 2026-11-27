import Link from "next/link";

const HERO_PHOTO = "/images/gallery-crown-flame.jpg";

export function Hero() {
  return (
    <header
      id="top"
      className="mx-auto grid max-w-[1440px] items-end gap-10 px-6 pb-16 pt-12 md:grid-cols-[1.25fr_0.75fr] md:px-12 md:pb-24 md:pt-16"
    >
      <div>
        <div className="mb-6 flex items-center gap-3 font-mono text-[12px] uppercase leading-4 tracking-[0.12em] text-muted">
          <span aria-hidden className="h-2 w-2 rounded-full bg-flame" />
          <span>Est. 2016 · Las Vegas, NV · Bookable now</span>
        </div>

        <h1
          className="font-stencil font-black uppercase text-ink"
          style={{ fontSize: "clamp(84px, 15vw, 216px)", lineHeight: 0.84 }}
        >
          Prodigal
          <br />
          Swan
        </h1>

        <p className="mt-8 max-w-[34ch] text-[21px] font-medium leading-[31px] text-ink md:text-[26px] md:leading-[34px]">
          Self-discovery&rsquo;s a bitch when you&rsquo;re{" "}
          <span className="text-flame-text">flammable.</span>
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="/contact" className="btn btn-primary">
            Book the Swan <span aria-hidden className="font-mono font-medium">→</span>
          </Link>
          <Link href="/#specs" className="btn btn-secondary">
            See the specs
          </Link>
        </div>

        <p className="mt-10 font-mono text-[12px] uppercase leading-4 tracking-[0.12em] text-muted">
          Fire · LED · 10,000 lb of attitude
        </p>
      </div>

      <figure className="relative m-0 border-2 border-weld bg-plate">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_PHOTO}
          alt="The Prodigal Swan firing its propane crown flame at dusk on the playa, two riders standing on its back."
          className="block aspect-[3/4] h-auto w-full object-cover"
        />
        <figcaption className="absolute bottom-0 left-0 bg-ink px-2 py-1 font-mono text-[12px] uppercase leading-4 tracking-[0.12em] text-ground">
          Crown flame · Black Rock City
        </figcaption>
      </figure>
    </header>
  );
}

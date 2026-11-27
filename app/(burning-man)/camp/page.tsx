import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Camp",
  description:
    "Swan Forest Camp at Burning Man — two art cars, one camp, Black Rock City.",
  alternates: { canonical: "/camp" },
};

export default function CampPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        Burning Man / Camp
      </div>
      <h1 className="mt-3 font-stencil text-[56px] font-black uppercase leading-[0.9] text-ink">
        Swan Forest Camp
      </h1>
      <div className="mt-8 space-y-6 text-[17px] leading-[27px] text-ink">
        {/* TODO: paste camp copy from the Wix admin. */}
        <p>
          Two art cars, one camp, Black Rock City. Swan Forest Camp is where
          Prodigal Swan and ForestHouse share a home for the burn.
        </p>
        <p>
          <a
            href="https://www.swanforestcamp.com"
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link"
          >
            swanforestcamp.com →
          </a>
        </p>
      </div>
    </main>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bios",
  description:
    "The Dust to Dust Collective and the misfits who built Prodigal Swan.",
  alternates: { canonical: "/bios" },
};

export default function BiosPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        Burning Man / Bios
      </div>
      <h1 className="mt-3 font-stencil text-[56px] font-black uppercase leading-[0.9] text-ink">
        The Dust to Dust Collective
      </h1>
      <div className="mt-8 space-y-6 text-[17px] leading-[27px] text-ink">
        {/* TODO: paste bios from the Wix admin. */}
        <p>
          Bios for the artists, drivers, and operators behind the Swan land
          here once we pull the copy off Wix.
        </p>
      </div>
    </main>
  );
}

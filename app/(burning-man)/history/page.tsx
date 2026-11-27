import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "History",
  description:
    "From Beezus Christ Supercar to a 2016 rebirth — the long story of how Prodigal Swan came to be.",
  alternates: { canonical: "/history" },
};

export default function HistoryPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        Burning Man / History
      </div>
      <h1 className="mt-3 font-stencil text-[56px] font-black uppercase leading-[0.9] text-ink">History</h1>
      <div className="mt-8 space-y-6 text-[17px] leading-[27px] text-ink">
        {/* TODO: paste history from the Wix admin. */}
        <p>
          The deeper version of the Beezus → Prodigal Swan origin lives here
          once we pull the copy off Wix. The condensed version is on the{" "}
          <a href="/about" className="prose-link">
            About
          </a>{" "}
          page.
        </p>
      </div>
    </main>
  );
}

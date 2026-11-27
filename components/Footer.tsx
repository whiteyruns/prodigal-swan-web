export function Footer() {
  return (
    <footer data-theme="night" className="border-t-2 border-weld px-6 pb-8 pt-14 md:px-12">
      <div className="mx-auto max-w-[1344px]">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/swan-mark.svg" alt="" className="swan-mark h-10 w-auto" />
            <span className="font-stencil text-[32px] font-black uppercase leading-none text-ink">
              Prodigal Swan
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6 font-condensed text-[14px] font-semibold uppercase leading-[17px] tracking-[0.1em]">
            <a href="/contact" className="text-ink hover:text-flame-text">
              Bookings →
            </a>
            <a
              href="https://instagram.com/prodigal_swan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink hover:text-flame-text"
            >
              @prodigal_swan
            </a>
            <a
              href="https://www.swanforestcamp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink hover:text-flame-text"
            >
              Swan Forest
            </a>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-seam pt-6 font-mono text-[12px] uppercase leading-4 tracking-[0.12em] text-muted">
          <span>© 2026 Prodigal Swan · Las Vegas, NV</span>
          <span>Built on a 1996 cargo mover · Burned twice · Coming back for thirds</span>
        </div>
      </div>
    </footer>
  );
}

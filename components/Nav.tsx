"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/#specs", label: "Specs" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#press", label: "Press" },
  { href: "/#ecosystem", label: "Where to find us" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b-2 border-weld bg-ground">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-6 py-3 md:px-12">
        <Link
          href="/"
          aria-label="Prodigal Swan home"
          className="flex items-center gap-2 text-ink"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/swan-mark.svg" alt="" className="swan-mark h-7 w-auto md:h-8" />
          <span className="whitespace-nowrap font-stencil text-[22px] font-black uppercase leading-none md:text-[26px]">
            Prodigal Swan
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <ul
            className={[
              "flex items-center gap-6",
              "max-[960px]:absolute max-[960px]:inset-x-0 max-[960px]:top-full max-[960px]:flex-col max-[960px]:items-stretch max-[960px]:gap-0 max-[960px]:border-b-2 max-[960px]:border-weld max-[960px]:bg-ground max-[960px]:px-6",
              open ? "max-[960px]:flex" : "max-[960px]:hidden",
            ].join(" ")}
          >
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b-2 border-transparent py-3 font-condensed text-[14px] font-semibold uppercase leading-[17px] tracking-[0.1em] text-ink hover:border-flame max-[960px]:border-seam max-[960px]:py-4"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link href="/contact" className="btn btn-primary !min-h-10 !px-4 !py-2">
            Book
          </Link>

          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="hidden min-h-11 items-center font-condensed text-[14px] font-semibold uppercase tracking-[0.1em] text-ink max-[960px]:inline-flex"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </nav>
  );
}

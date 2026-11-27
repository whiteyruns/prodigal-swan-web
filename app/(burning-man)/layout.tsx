import Link from "next/link";

const subNav = [
  { href: "/camp", label: "Camp" },
  { href: "/bios", label: "Bios" },
  { href: "/history", label: "History" },
];

export default function BurningManLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="border-b-2 border-weld">
        <div className="mx-auto flex max-w-5xl items-center gap-2 px-6 py-4">
          <span className="mr-4 font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
            Burning Man
          </span>
          <ul className="flex gap-2">
            {subNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block border-b-2 border-transparent px-3 py-3 font-condensed text-[14px] font-semibold uppercase tracking-[0.1em] text-ink hover:border-flame"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {children}
    </div>
  );
}

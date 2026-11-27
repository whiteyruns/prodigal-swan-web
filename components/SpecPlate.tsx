/** Riveted manufacturer's data plate. See design system › SpecPlate. */
export function SpecPlate({
  serial,
  children,
  className = "",
}: {
  serial: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`plate p-6 ${className}`}>
      <span className="rivets" aria-hidden />
      <p className="mb-3 border-b-2 border-weld pb-3 text-center font-mono text-[12px] uppercase leading-4 tracking-[0.12em] text-muted">
        {serial}
      </p>
      {children}
    </div>
  );
}

export function PlateRow({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(120px,40%)_1fr] items-baseline gap-2 border-b border-seam py-2 last:border-b-0">
      <span className="font-condensed text-[14px] font-semibold uppercase leading-[17px] tracking-[0.1em] text-muted">
        {k}
      </span>
      <span className="font-mono text-[15px] font-medium uppercase leading-[22px] text-ink">
        {v}
      </span>
    </div>
  );
}

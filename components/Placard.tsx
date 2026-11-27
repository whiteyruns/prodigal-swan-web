type Variant = "danger" | "caution" | "notice";

const head: Record<Variant, string> = {
  danger: "bg-fire-red text-on-fire-red",
  caution: "bg-hazard text-on-hazard",
  notice: "bg-blueprint text-ground",
};

const label: Record<Variant, string> = {
  danger: "Danger",
  caution: "Caution",
  notice: "Notice",
};

function Warn() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-[26px] w-[26px] flex-none">
      <path
        fill="currentColor"
        d="M12 2 1 22h22L12 2zm-1.3 7h2.6l-.4 7h-1.8l-.4-7zm1.3 9.2a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z"
      />
    </svg>
  );
}

/**
 * Safety placard. DANGER = real fire-safety facts only (no jokes).
 * CAUTION = where the voice lives. NOTICE = logistics.
 */
export function Placard({
  variant,
  children,
  fine,
  className = "",
}: {
  variant: Variant;
  children: React.ReactNode;
  fine?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[4px] border-4 border-on-placard bg-placard text-on-placard ${className}`}
    >
      <div
        className={`flex items-center gap-3 px-4 py-2 font-condensed text-[28px] font-extrabold uppercase leading-[30px] tracking-[0.04em] ${head[variant]}`}
      >
        {variant !== "notice" && <Warn />}
        {label[variant]}
      </div>
      <div className="p-4 font-condensed text-[24px] font-bold uppercase leading-[27px]">
        {children}
        {fine && (
          <span className="mt-2 block font-sans text-[14px] font-normal normal-case leading-[21px]">
            {fine}
          </span>
        )}
      </div>
    </div>
  );
}

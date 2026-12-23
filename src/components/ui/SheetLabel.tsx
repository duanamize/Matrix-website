/** Drawing-sheet reference shown beside a section heading, e.g. "S-100 / Services". */
export function SheetLabel({ code, children }: { code?: string; children: React.ReactNode }) {
  return (
    <p className="label text-ink-muted [.on-inverse_&]:text-on-inverse-muted flex items-center gap-3">
      {code ? (
        <span className="text-ink [.on-inverse_&]:text-on-inverse border border-current px-1.5 py-0.5">
          {code}
        </span>
      ) : null}
      <span>{children}</span>
    </p>
  );
}

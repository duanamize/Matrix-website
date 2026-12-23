/** Scope list with mono item numbers, like the notes column of a drawing. */
export function NumberedList({ items, columns = 1 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ol
      className={`border-ink border-t-2 ${columns === 2 ? "md:grid md:grid-cols-2 md:gap-x-8" : ""}`}
    >
      {items.map((item, index) => (
        <li key={item} className="border-line flex gap-4 border-b py-3.5">
          <span className="figure text-ink-muted w-7 shrink-0 pt-0.5 text-sm" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

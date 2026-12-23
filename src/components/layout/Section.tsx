import { SheetLabel } from "@/components/ui/SheetLabel";

type Props = {
  id: string;
  sheet?: string;
  label?: string;
  title: string;
  lede?: string;
  /** "split": heading in a left rail, content on the right. "stack": heading above content. */
  layout?: "split" | "stack";
  tone?: "surface" | "raised" | "sunken";
  aside?: React.ReactNode;
  children: React.ReactNode;
};

const tones = {
  surface: "bg-surface",
  raised: "bg-surface-raised",
  sunken: "bg-surface-sunken",
} as const;

/** Standard page section on the 12-column sheet grid. */
export function Section({
  id,
  sheet,
  label,
  title,
  lede,
  layout = "split",
  tone = "surface",
  aside,
  children,
}: Props) {
  const split = layout === "split";
  return (
    <section
      aria-labelledby={`${id}-title`}
      id={id}
      className={`${tones[tone]} border-line border-b`}
    >
      <div className="sheet grid-12 gap-y-10 py-16 lg:py-24">
        <div
          className={`reveal ${split ? "col-span-12 lg:col-span-4" : "col-span-12 lg:col-span-8"}`}
        >
          {sheet || label ? <SheetLabel code={sheet}>{label ?? title}</SheetLabel> : null}
          <h2 id={`${id}-title`} className={`text-title ${sheet || label ? "mt-5" : ""}`}>
            {title}
          </h2>
          {lede ? <p className="text-lede text-ink-muted mt-5 max-w-[52ch]">{lede}</p> : null}
          {aside ? <div className="mt-8">{aside}</div> : null}
        </div>
        <div
          className={`reveal-kids ${split ? "col-span-12 lg:col-span-7 lg:col-start-6" : "col-span-12"}`}
        >
          {children}
        </div>
      </div>
    </section>
  );
}

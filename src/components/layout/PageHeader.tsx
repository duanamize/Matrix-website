import Link from "next/link";
import { site } from "@/content/site";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export type Crumb = { name: string; path: string };

type Props = {
  sheet: string;
  title: string;
  lede: string;
  /** Trail after Home. The last item is the current page. */
  crumbs: Crumb[];
  /** Rows of the drawing title block. */
  titleBlock?: readonly { label: string; value: string }[];
};

/**
 * Inner-page header drawn as the title block of an engineering sheet:
 * heading on the left, bordered data block on the right.
 */
export function PageHeader({ sheet, title, lede, crumbs, titleBlock = [] }: Props) {
  const trail = [{ name: site.ui.home, path: "/" }, ...crumbs];
  return (
    <div className="border-line-strong bg-surface-raised border-b">
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <div className="sheet grid-12 gap-y-10 pt-8 pb-12 lg:pt-10 lg:pb-16">
        <div className="enter col-span-12 lg:col-span-8">
          <nav aria-label={site.ui.breadcrumb}>
            <ol className="label text-ink-muted flex flex-wrap items-center gap-x-2 gap-y-1">
              {trail.map((crumb, index) => {
                const last = index === trail.length - 1;
                return (
                  <li key={crumb.path} className="flex items-center gap-2">
                    {last ? (
                      <span aria-current="page" className="text-ink py-2">
                        {crumb.name}
                      </span>
                    ) : (
                      <>
                        <Link href={crumb.path} className="py-2 underline-offset-4 hover:underline">
                          {crumb.name}
                        </Link>
                        <span aria-hidden="true">/</span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
          <h1 className="text-title mt-6 max-w-[22ch]">{title}</h1>
          <p className="text-lede text-ink-muted mt-5 max-w-[58ch]">{lede}</p>
        </div>
        <dl className="border-ink enter enter-2 col-span-12 self-end border sm:col-span-8 lg:col-span-4">
          <div className="border-ink flex items-baseline justify-between gap-4 border-b px-4 py-2.5">
            <dt className="label text-ink-muted">{site.ui.sheet}</dt>
            <dd className="figure text-lg font-medium">{sheet}</dd>
          </div>
          {titleBlock.map((row) => (
            <div
              key={row.label}
              className="border-line flex items-baseline justify-between gap-4 border-b px-4 py-2.5 last:border-b-0"
            >
              <dt className="label text-ink-muted shrink-0">{row.label}</dt>
              <dd className="text-right text-sm font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

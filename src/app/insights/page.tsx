import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { insightsPage as copy } from "@/content/pages";
import { areInsightsPublished, getInsights } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

// Unlinked and noindex until `insightsPublished` is switched on (src/content/insights).
export const metadata: Metadata = pageMetadata({
  ...copy.meta,
  path: "/insights",
  index: areInsightsPublished(),
});

export default async function InsightsPage() {
  const articles = await getInsights();
  if (articles.length === 0) notFound();
  return (
    <>
      <PageHeader
        sheet={copy.sheet}
        title={copy.title}
        lede={copy.lede}
        crumbs={[{ name: copy.title, path: "/insights" }]}
      />
      <div className="sheet py-14 lg:py-20">
        <ul className="border-ink max-w-3xl border-t-2">
          {articles.map((article) => (
            <li key={article.slug} className="border-line border-b py-6">
              <p className="figure text-ink-muted text-sm">{article.publishedAt}</p>
              <h2 className="text-heading mt-1">
                <Link href={`/insights/${article.slug}`} className="hover:underline">
                  {article.title}
                </Link>
              </h2>
              <p className="text-ink-muted mt-2">{article.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { TextLink } from "@/components/ui/TextLink";
import { insightsPage as copy } from "@/content/pages";
import { areInsightsPublished, getInsight, getInsightBody, getInsights } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = PageProps<"/insights/[slug]">;

export async function generateStaticParams() {
  const params = (await getInsights()).map(({ slug }) => ({ slug }));
  // Cache Components requires at least one param; with no articles this one renders the 404.
  return params.length > 0 ? params : [{ slug: "unpublished" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getInsight((await params).slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/insights/${article.slug}`,
    index: areInsightsPublished(),
  });
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const [article, Body] = await Promise.all([getInsight(slug), getInsightBody(slug)]);
  if (!article || !Body) notFound();
  return (
    <>
      <PageHeader
        sheet={copy.sheet}
        title={article.title}
        lede={article.description}
        crumbs={[
          { name: copy.title, path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ]}
        titleBlock={[
          { label: copy.byLabel, value: article.author },
          { label: copy.dateLabel, value: article.publishedAt },
        ]}
      />
      <div className="sheet grid-12 py-14 lg:py-20">
        <article className="prose-sheet col-span-12 lg:col-span-8 lg:col-start-3">
          <Body />
          <p className="pt-8">
            <TextLink href="/insights">{copy.back}</TextLink>
          </p>
        </article>
      </div>
    </>
  );
}

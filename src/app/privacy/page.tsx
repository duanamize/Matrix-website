import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { privacyPage as copy } from "@/content/pages";
import { getPrivacyBody } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...copy.meta, path: "/privacy" });

export default async function PrivacyPage() {
  const Body = await getPrivacyBody();
  return (
    <>
      <PageHeader
        sheet={copy.sheet}
        title={copy.title}
        lede={copy.lede}
        crumbs={[{ name: copy.title, path: "/privacy" }]}
      />
      <div className="sheet grid-12 py-14 lg:py-20">
        <div className="prose-sheet col-span-12 lg:col-span-8 lg:col-start-3">
          <Body />
        </div>
      </div>
    </>
  );
}

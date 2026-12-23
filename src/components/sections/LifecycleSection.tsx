import { SheetLabel } from "@/components/ui/SheetLabel";
import { cutaway, home } from "@/content/pages";
import { LifecycleCutaway } from "@/features/lifecycle-cutaway/LifecycleCutaway";
import { getLifecycle } from "@/lib/content";

/** The one full navy section on the home page: the interactive lifecycle cutaway. */
export async function LifecycleSection() {
  const { stages, systems } = await getLifecycle();
  const copy = home.lifecycle;
  return (
    <section
      aria-labelledby="lifecycle-title"
      id="lifecycle"
      className="on-inverse bg-inverse text-on-inverse"
    >
      <div className="sheet py-16 lg:py-24">
        <div className="reveal grid-12 mb-10 items-end gap-y-5">
          <div className="col-span-12 lg:col-span-6">
            <SheetLabel code={copy.sheet}>{cutaway.tabsLabel}</SheetLabel>
            <h2 id="lifecycle-title" className="text-title mt-5">
              {copy.title}
            </h2>
          </div>
          <p className="text-lede text-on-inverse-muted col-span-12 max-w-[52ch] lg:col-span-5 lg:col-start-8">
            {copy.lede}
          </p>
        </div>
        <LifecycleCutaway stages={stages} systems={systems} copy={cutaway} />
      </div>
    </section>
  );
}

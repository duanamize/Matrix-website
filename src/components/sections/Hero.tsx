import { ButtonLink } from "@/components/ui/Button";
import { SheetLabel } from "@/components/ui/SheetLabel";
import { TextLink } from "@/components/ui/TextLink";
import { home } from "@/content/pages";
import { site } from "@/content/site";
import { SingleLineDiagram } from "./SingleLineDiagram";

export function Hero() {
  const { hero, proof } = home;
  return (
    <section aria-labelledby="hero-title" className="border-line-strong bg-surface-raised border-b">
      <div className="sheet grid-12 gap-y-12 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="col-span-12 lg:col-span-7 lg:pr-6">
          <SheetLabel>{hero.eyebrow}</SheetLabel>
          <h1 id="hero-title" className="text-display mt-6">
            {hero.title}
          </h1>
          <p className="text-lede text-ink-muted mt-6 max-w-[56ch]">{hero.lede}</p>
          <div className="mt-9 flex flex-col gap-x-8 gap-y-3 sm:flex-row sm:items-center">
            <ButtonLink href={site.cta.primary.href}>{site.cta.primary.label}</ButtonLink>
            <TextLink href={hero.secondaryCta.href}>{hero.secondaryCta.label}</TextLink>
          </div>
        </div>
        <figure className="col-span-12 sm:col-span-10 sm:col-start-2 lg:col-span-5 lg:col-start-8">
          <div className="drafting border-ink bg-surface border p-4 sm:p-6">
            <SingleLineDiagram labels={hero.drawing.labels} />
          </div>
          <figcaption className="border-ink text-ink-muted flex gap-4 border border-t-0 px-4 py-3 text-sm">
            <span className="figure text-ink shrink-0 font-medium">{hero.drawing.sheet}</span>
            <span>{hero.drawing.caption}</span>
          </figcaption>
        </figure>
      </div>

      <div className="border-line-strong border-t">
        <div className="sheet py-10">
          <h2 className="label text-ink-muted">{proof.label}</h2>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-x-10">
            {proof.items.map((item) => (
              <div
                key={item.text}
                className="border-ink flex flex-col-reverse justify-end border-t-2 pt-4"
              >
                <dt className="text-ink-muted mt-2 text-sm">{item.text}</dt>
                <dd className="flex items-baseline gap-2">
                  <span className="figure text-[clamp(2rem,1.4rem+2.6vw,3.25rem)] leading-none font-medium">
                    {item.value}
                  </span>
                  <span className="label">{item.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-ink-muted mt-6 text-sm">{proof.note}</p>
        </div>
      </div>
    </section>
  );
}

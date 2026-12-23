import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { ClientRoster } from "@/components/sections/ClientRoster";
import { CtaBand } from "@/components/sections/CtaBand";
import { DisciplineIndex } from "@/components/sections/DisciplineIndex";
import { FounderBlock } from "@/components/sections/FounderBlock";
import { Hero } from "@/components/sections/Hero";
import { LifecycleSection } from "@/components/sections/LifecycleSection";
import { ProgrammeList } from "@/components/sections/ProgrammeList";
import { ServiceIndex } from "@/components/sections/ServiceIndex";
import { TextLink } from "@/components/ui/TextLink";
import { home } from "@/content/pages";
import { site } from "@/content/site";
import {
  getApprovedClients,
  getDisciplines,
  getFeaturedProjects,
  getFounder,
  getServices,
} from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({ ...home.meta, path: "/" }),
  title: { absolute: `${site.name} | ${home.meta.title}` },
};

export default async function HomePage() {
  const [services, disciplines, featured, clients, founder] = await Promise.all([
    getServices(),
    getDisciplines(),
    getFeaturedProjects(),
    getApprovedClients(),
    getFounder(),
  ]);

  return (
    <>
      <Hero />
      <ClientRoster
        label={home.clients.label}
        pauseLabel={home.clients.pauseLabel}
        clients={clients}
      />
      <LifecycleSection />

      <Section
        id="services"
        sheet={home.services.sheet}
        label={home.services.label}
        title={home.services.title}
        lede={home.services.lede}
        aside={<TextLink href="/services">{home.services.allLabel}</TextLink>}
      >
        <ServiceIndex services={services} />
        <h3 className="text-heading mt-14">{home.services.disciplinesTitle}</h3>
        <p className="text-ink-muted mt-2 mb-6">{home.services.disciplinesLede}</p>
        <DisciplineIndex disciplines={disciplines} />
      </Section>

      <Section
        id="programmes"
        sheet={home.programmes.sheet}
        label={home.programmes.label}
        title={home.programmes.title}
        lede={home.programmes.lede}
        layout="stack"
        tone="raised"
      >
        <ProgrammeList projects={featured} />
        <p className="mt-8">
          <TextLink href="/projects">{home.programmes.allLabel}</TextLink>
        </p>
      </Section>

      <Section
        id="why"
        sheet={home.why.sheet}
        label={home.why.notesLabel}
        title={home.why.title}
        lede={home.why.lede}
      >
        <ol className="reveal-kids border-ink border-t-2">
          {home.why.points.map((point, index) => (
            <li
              key={point.title}
              className="border-line grid grid-cols-[2.75rem_1fr] gap-x-3 border-b py-5 sm:grid-cols-[4rem_1fr]"
            >
              <span className="figure text-ink-muted pt-0.5 text-sm" aria-hidden="true">
                {index + 1}.
              </span>
              <div>
                <h3 className="text-lg font-semibold">{point.title}</h3>
                <p className="text-ink-muted mt-1 max-w-[60ch]">{point.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="founder"
        sheet={home.founder.sheet}
        label={home.founder.label}
        title={home.founder.title}
        tone="raised"
      >
        <FounderBlock founder={founder}>
          <p>{founder.summary}</p>
          <p className="mt-4">
            <TextLink href="/about#founder">{home.founder.profileLabel}</TextLink>
          </p>
        </FounderBlock>
      </Section>

      <CtaBand />
    </>
  );
}

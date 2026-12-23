import Link from "next/link";
import { Arrow } from "@/components/ui/Button";
import type { Project } from "@/content/schemas";

function href(project: Project) {
  return project.caseStudy ? `/projects/${project.slug}` : `/projects#${project.slug}`;
}

function Specs({ project }: { project: Project }) {
  const specs = [
    project.capacityMw,
    project.racks ? `${project.racks} racks` : undefined,
    project.tier,
  ].filter(Boolean);
  return (
    <ul className="figure flex flex-wrap gap-x-4 gap-y-1 text-sm">
      {specs.map((spec) => (
        <li key={spec} className="border-ink border-b pb-0.5">
          {spec}
        </li>
      ))}
    </ul>
  );
}

/** Featured programmes: one lead entry across the sheet, the rest in a row beneath it. */
export function ProgrammeList({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects;
  if (!lead) return null;
  return (
    <div className="border-ink border-t-2">
      <Link
        href={href(lead)}
        className="group grid-12 border-line-strong hover:bg-surface-sunken gap-y-4 border-b py-8 sm:px-3"
      >
        <span className="figure col-span-12 text-[clamp(3rem,2rem+5vw,6rem)] leading-none font-medium lg:col-span-4">
          {lead.capacityMw}
        </span>
        <span className="col-span-12 lg:col-span-8">
          <span className="label text-ink-muted block">
            {lead.sectors.join(" / ")} · {lead.location}
          </span>
          <span className="text-heading mt-2 block font-semibold [font-stretch:112%]">
            {lead.title}
          </span>
          <span className="text-ink-muted mt-2 block max-w-[60ch]">{lead.summary}</span>
          <span className="mt-3 flex items-center gap-3 text-sm">
            {lead.role}, {lead.employer}
            <Arrow className="shrink-0 transition-transform group-hover:translate-x-1" />
          </span>
        </span>
      </Link>
      <ul className="grid md:grid-cols-3 md:gap-x-8">
        {rest.map((project) => (
          <li key={project.slug} className="border-line border-b">
            <Link
              href={href(project)}
              className="group hover:bg-surface-sunken flex h-full flex-col py-6 sm:px-3"
            >
              <span className="label text-ink-muted">{project.sectors.join(" / ")}</span>
              <span className="mt-2 text-lg leading-snug font-semibold">{project.title}</span>
              <span className="text-ink-muted mt-2 mb-4">{project.summary}</span>
              <span className="mt-auto">
                <Specs project={project} />
              </span>
              <span className="text-ink-muted mt-3 flex items-center gap-3 text-sm">
                {project.employer}
                <Arrow className="text-ink shrink-0 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

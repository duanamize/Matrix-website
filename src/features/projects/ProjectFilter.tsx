"use client";

import Link from "next/link";
import { useState } from "react";
import { Arrow } from "@/components/ui/Button";
import type { Project } from "@/content/schemas";

type Props = {
  projects: Project[];
  sectors: readonly string[];
  copy: {
    label: string;
    all: string;
    count: { one: string; other: string };
    caseStudy: string;
    columns: { programme: string; capacity: string; racks: string; tier: string; role: string };
  };
};

const cell = "figure text-sm";

/** Sector filter over the programme register. Filtering is local state; the list is server-rendered. */
export function ProjectFilter({ projects, sectors, copy }: Props) {
  const [sector, setSector] = useState<string | null>(null);
  const visible = sector
    ? projects.filter((p) => (p.sectors as string[]).includes(sector))
    : projects;
  const options = [null, ...sectors];

  return (
    <div>
      <div role="group" aria-label={copy.label} className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = option === sector;
          return (
            <button
              key={option ?? "all"}
              type="button"
              aria-pressed={active}
              onClick={() => setSector(option)}
              className="label border-line-strong hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-surface min-h-11 border px-4"
            >
              {option ?? copy.all}
            </button>
          );
        })}
      </div>
      <p role="status" className="figure text-ink-muted mt-5 text-sm">
        {String(visible.length).padStart(2, "0")}{" "}
        {visible.length === 1 ? copy.count.one : copy.count.other}
      </p>

      <div
        aria-hidden="true"
        className="label border-line-strong text-ink-muted mt-4 hidden grid-cols-[1fr_9rem_5rem_8rem_15rem] gap-x-6 border-b pb-2 lg:grid"
      >
        <span>{copy.columns.programme}</span>
        <span>{copy.columns.capacity}</span>
        <span>{copy.columns.racks}</span>
        <span>{copy.columns.tier}</span>
        <span>{copy.columns.role}</span>
      </div>
      <ul className="border-ink border-t-2 lg:border-t-0">
        {visible.map((project) => (
          <li
            key={project.slug}
            id={project.slug}
            className="border-line grid scroll-mt-8 gap-x-6 gap-y-3 border-b py-6 lg:grid-cols-[1fr_9rem_5rem_8rem_15rem]"
          >
            <div>
              <p className="label text-ink-muted">
                {project.sectors.join(" / ")}
                {project.location ? ` · ${project.location}` : ""}
              </p>
              <h3 className="mt-1.5 text-lg leading-snug font-semibold">{project.title}</h3>
              <p className="text-ink-muted mt-2 max-w-[62ch]">{project.summary}</p>
              {project.caseStudy ? (
                <Link
                  href={`/projects/${project.slug}`}
                  className="link mt-2 inline-flex min-h-11 items-center gap-3 font-semibold"
                >
                  {copy.caseStudy}
                  <span className="sr-only">: {project.title}</span>
                  <Arrow />
                </Link>
              ) : null}
            </div>
            <dl className="contents max-lg:flex max-lg:flex-wrap max-lg:gap-x-8 max-lg:gap-y-2">
              {(
                [
                  [copy.columns.capacity, project.capacityMw],
                  [copy.columns.racks, project.racks],
                  [copy.columns.tier, project.tier],
                ] as const
              ).map(([label, value]) => (
                <div key={label} className={value ? "" : "max-lg:hidden"}>
                  <dt className="label text-ink-muted lg:sr-only">{label}</dt>
                  <dd className={cell}>{value ?? <span aria-hidden="true">–</span>}</dd>
                </div>
              ))}
              <div className="max-lg:basis-full">
                <dt className="label text-ink-muted lg:sr-only">{copy.columns.role}</dt>
                <dd className="text-sm">
                  {project.role}
                  <span className="text-ink-muted block">{project.employer}</span>
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}

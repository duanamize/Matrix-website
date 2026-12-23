"use client";

import Link from "next/link";
import { Tabs } from "radix-ui";
import { useState } from "react";
import { Arrow } from "@/components/ui/Button";
import type { Stage, StageId, System, SystemId } from "@/content/schemas";
import { CutawayDrawing, type DrawingLabels } from "./CutawayDrawing";

type Props = {
  stages: Stage[];
  systems: System[];
  copy: {
    tabsLabel: string;
    stageLabel: string;
    gateLabel: string;
    systemsLabel: string;
    hint: string;
    disciplineLink: string;
    serviceLink: string;
    showAll: string;
    drawing: { title: string; description: string; notToScale: string; labels: DrawingLabels };
  };
};

const swatch: Record<SystemId, string> = {
  power: "bg-sys-power",
  cooling: "bg-sys-cooling",
  civil: "bg-sys-civil",
  fire: "bg-sys-fire",
  elv: "bg-sys-elv",
};

/**
 * Stage tabs + drawing + per-stage system list. Tabs are Radix (arrow keys, Home/End);
 * system rows are toggle buttons. Nothing listens to scroll.
 */
export function LifecycleCutaway({ stages, systems, copy }: Props) {
  const [stage, setStage] = useState<StageId>(stages[0]!.id);
  const [selected, setSelected] = useState<SystemId | null>(null);
  const [hovered, setHovered] = useState<SystemId | null>(null);
  const toggle = (id: SystemId) => setSelected((current) => (current === id ? null : id));

  return (
    <Tabs.Root value={stage} onValueChange={(value) => setStage(value as StageId)}>
      <Tabs.List
        aria-label={copy.tabsLabel}
        className="border-line-inverse grid grid-cols-2 border-t border-l lg:grid-cols-4"
      >
        {stages.map((item) => (
          <Tabs.Trigger
            key={item.id}
            value={item.id}
            className="group border-line-inverse text-on-inverse-muted hover:text-on-inverse data-[state=active]:bg-on-inverse data-[state=active]:text-inverse flex min-h-16 flex-col items-start justify-center gap-1 border-r border-b px-4 py-3 text-left"
          >
            <span className="label">
              {copy.stageLabel} {item.number}
            </span>
            <span className="text-[0.9375rem] leading-tight font-semibold sm:text-base">
              {item.shortTitle}
            </span>
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      <div className="grid-12 mt-8 gap-y-8">
        <figure className="col-span-12 self-start lg:sticky lg:top-6 lg:col-span-8">
          <div className="border-line-inverse border p-2 sm:p-4">
            <CutawayDrawing
              stage={stage}
              focus={hovered ?? selected}
              title={copy.drawing.title}
              description={copy.drawing.description}
              labels={copy.drawing.labels}
              onPick={toggle}
            />
          </div>
          <figcaption className="label text-on-inverse-muted mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            {systems.map((system) => (
              <span key={system.id} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className={`h-0.5 w-5 ${swatch[system.id]}`} />
                {system.label}
              </span>
            ))}
            <span className="ml-auto normal-case">{copy.drawing.notToScale}</span>
          </figcaption>
        </figure>

        {stages.map((item) => (
          <Tabs.Content key={item.id} value={item.id} className="col-span-12 lg:col-span-4">
            <h3 className="text-heading">{item.title}</h3>
            <p className="text-on-inverse-muted mt-3">{item.summary}</p>
            <p className="border-accent mt-4 border-l-2 pl-3">
              <span className="label text-on-inverse-muted block">{copy.gateLabel}</span>
              {item.gate}
            </p>

            <div className="mt-6 flex items-baseline justify-between gap-4">
              <h4 className="label text-on-inverse-muted">{copy.systemsLabel}</h4>
              {selected ? (
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="label min-h-11 underline underline-offset-4"
                >
                  {copy.showAll}
                </button>
              ) : null}
            </div>
            <p className="text-on-inverse-muted mt-1 text-sm">{copy.hint}</p>
            <ul className="border-line-inverse mt-3 border-t">
              {systems.map((system) => {
                const active = selected === system.id;
                return (
                  <li key={system.id} className="border-line-inverse border-b">
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggle(system.id)}
                      onPointerEnter={(event) =>
                        event.pointerType === "mouse" && setHovered(system.id)
                      }
                      onPointerLeave={() => setHovered(null)}
                      className="aria-pressed:bg-inverse-raised flex w-full gap-3 py-3 text-left"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-1.5 h-3 w-3 shrink-0 ${swatch[system.id]}`}
                      />
                      <span>
                        <span className="block font-semibold">{system.label}</span>
                        <span className="text-on-inverse-muted block text-sm">
                          {item.systems[system.id]}
                        </span>
                      </span>
                    </button>
                    {active ? (
                      <Link
                        href={`/services/disciplines/${system.discipline}`}
                        className="label mb-3 ml-6 inline-flex min-h-11 items-center gap-2 underline underline-offset-4"
                      >
                        {copy.disciplineLink}: {system.label}
                        <Arrow />
                      </Link>
                    ) : null}
                  </li>
                );
              })}
            </ul>
            <Link
              href={item.link.href}
              className="border-on-inverse hover:bg-on-inverse hover:text-inverse mt-6 flex min-h-14 items-center justify-between gap-4 border px-4 py-3 font-semibold"
            >
              <span>
                <span className="label block font-medium opacity-80">{copy.serviceLink}</span>
                {item.link.label}
              </span>
              <Arrow />
            </Link>
          </Tabs.Content>
        ))}
      </div>
    </Tabs.Root>
  );
}

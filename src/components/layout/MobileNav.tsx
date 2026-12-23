"use client";

import { Dialog } from "radix-ui";
import { useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { NavLink } from "./NavLink";

type Props = {
  items: readonly { label: string; href: string }[];
  cta: { label: string; href: string };
  phone: { label: string; href: string };
  labels: { menu: string; close: string; nav: string };
};

/** Full-screen menu for small viewports. Radix Dialog supplies focus trap and Escape handling. */
export function MobileNav({ items, cta, phone, labels }: Props) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="label border-ink text-ink inline-flex min-h-12 items-center gap-3 border px-4 lg:hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 18 12"
          className="h-3 w-[18px]"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M0 1h18M0 6h18M0 11h18" />
        </svg>
        {labels.menu}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="bg-surface fixed inset-0 z-50 flex flex-col overflow-y-auto px-[clamp(1.125rem,4vw,3rem)] pt-4 pb-8 lg:hidden"
        >
          <div className="flex items-center justify-between">
            <Dialog.Title className="label text-ink-muted">{labels.nav}</Dialog.Title>
            <Dialog.Close className="label border-ink inline-flex min-h-12 items-center gap-3 border px-4">
              <svg
                aria-hidden="true"
                viewBox="0 0 12 12"
                className="h-3 w-3"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M1 1l10 10M11 1L1 11" />
              </svg>
              {labels.close}
            </Dialog.Close>
          </div>
          <nav aria-label={labels.nav} className="border-ink mt-8 border-t-2">
            <ul>
              {items.map((item, index) => (
                <li key={item.href} className="border-line border-b">
                  <NavLink
                    href={item.href}
                    onNavigate={close}
                    className="aria-[current]:text-link flex min-h-16 items-center gap-5 text-2xl font-semibold"
                  >
                    <span className="figure text-ink-muted text-sm font-normal" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 flex flex-col gap-4">
            <NavLink href={cta.href} onNavigate={close} className={buttonClass("primary")}>
              {cta.label}
            </NavLink>
            <a
              href={phone.href}
              className="figure border-line-strong inline-flex min-h-12 items-center justify-center border"
            >
              {phone.label}
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

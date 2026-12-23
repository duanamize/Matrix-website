import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/content/site";
import { MobileNav } from "./MobileNav";
import { NavLink } from "./NavLink";

export function Header() {
  const { nav, cta, contact, ui } = site;
  return (
    <header className="border-line-strong bg-surface-raised border-b">
      <div className="sheet flex items-center justify-between gap-6 py-3">
        <Link href="/" aria-label={ui.homeLinkLabel} className="shrink-0">
          <Logo className="h-16 w-auto lg:h-[4.5rem]" />
        </Link>
        <nav aria-label={ui.mainNavigation} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="hover:border-line-strong aria-[current]:border-ink inline-flex min-h-12 items-center border-b-2 border-transparent px-3.5 text-[0.9375rem] font-medium aria-[current]:font-semibold"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-5">
          <a
            href={contact.phoneHref}
            className="figure hidden min-h-12 items-center text-sm xl:inline-flex"
          >
            {contact.phoneDisplay}
          </a>
          <Link href={cta.primary.href} className={buttonClass("primary", "max-sm:hidden")}>
            {cta.primary.label}
          </Link>
          <MobileNav
            items={nav}
            cta={cta.primary}
            phone={{ label: contact.phoneDisplay, href: contact.phoneHref }}
            labels={{ menu: ui.menu, close: ui.closeMenu, nav: ui.mainNavigation }}
          />
        </div>
      </div>
    </header>
  );
}

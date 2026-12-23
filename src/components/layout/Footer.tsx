import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/content/site";
import { areInsightsPublished, getServices } from "@/lib/content";
import { insightsPage } from "@/content/pages";

const linkClass =
  "inline-block py-2.5 leading-snug text-on-inverse-muted hover:text-on-inverse hover:underline";

export async function Footer() {
  const services = await getServices();
  const { footer, contact, ui } = site;
  const company = areInsightsPublished()
    ? [...footer.company, { label: insightsPage.title, href: "/insights" }]
    : footer.company;

  return (
    <footer className="on-inverse bg-inverse text-on-inverse">
      <div className="sheet grid-12 gap-y-12 py-16">
        <div className="col-span-12 lg:col-span-4">
          {/* On navy the logo always sits on a light panel. */}
          <Link
            href="/"
            aria-label={ui.homeLinkLabel}
            className="bg-surface-raised inline-block p-4"
          >
            <Logo className="h-28 w-auto" />
          </Link>
          <p className="text-on-inverse-muted mt-6 max-w-sm">{footer.statement}</p>
        </div>
        <nav
          aria-label={ui.footerNavigation}
          className="col-span-12 grid gap-10 sm:grid-cols-2 lg:col-span-5"
        >
          <div>
            <h2 className="label text-on-inverse-muted">{footer.groups.services}</h2>
            <ul className="mt-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className={linkClass}>
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={footer.allDisciplines.href} className={linkClass}>
                  {footer.allDisciplines.label}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="label text-on-inverse-muted">{footer.groups.company}</h2>
            <ul className="mt-3">
              {company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <div className="col-span-12 lg:col-span-3">
          <h2 className="label text-on-inverse-muted">{footer.groups.reach}</h2>
          <address className="text-on-inverse-muted mt-3 not-italic">
            {contact.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <p className="mt-3">
            <a href={contact.phoneHref} className={`figure ${linkClass} text-on-inverse`}>
              {contact.phoneDisplay}
            </a>
          </p>
          <p>
            <a
              href={`mailto:${contact.email}`}
              className={`${linkClass} text-on-inverse break-all`}
            >
              {contact.email}
            </a>
          </p>
        </div>
      </div>
      <div className="border-line-inverse border-t">
        <div className="sheet label text-on-inverse-muted flex flex-col gap-2 py-5 sm:flex-row sm:justify-between">
          <p>&copy; {footer.rights}</p>
          <p>
            {footer.gstinLabel} {contact.gstin}
          </p>
        </div>
      </div>
    </footer>
  );
}

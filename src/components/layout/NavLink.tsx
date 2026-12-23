"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Navigation link that marks itself as current for the active section. */
export function NavLink({
  href,
  className = "",
  onNavigate,
  children,
}: {
  href: string;
  className?: string;
  onNavigate?: () => void;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const current = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      onClick={onNavigate}
      className={className}
    >
      {children}
    </Link>
  );
}

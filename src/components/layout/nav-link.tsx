"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children: string;
};

/** Footer link that highlights the page the visitor is on. */
export function NavLink({ href, children }: NavLinkProps) {
  const isCurrent = usePathname() === href;

  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      className="transition-colors hover:text-teal aria-[current=page]:text-teal"
    >
      {children}
    </Link>
  );
}

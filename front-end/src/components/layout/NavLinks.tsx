"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function NavLinks() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  return (
    <ul className="nav-links">
      {links.map(({ href, label }) => {
        const isActive =
          href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(`${href}/`);

        return (
          <li key={href} className="relative">
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "nav-link relative inline-block py-1 transition-colors",
                isActive ? "nav-link-active" : "opacity-80 hover:opacity-100",
              )}
            >
              {label}
              {isActive && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="nav-active-bar"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 34 }
                  }
                />
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

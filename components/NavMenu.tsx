"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { models, nav } from "@/content/site";
import { cx } from "@/lib/format";

/** ¿El link del menú corresponde a la página actual? */
export function isNavActive(href: string, label: string, pathname: string) {
  if (pathname === href) return true;
  // La página de un modelo marca su línea.
  const model = models.find((m) => pathname === `/modelos/${m.slug}`);
  return model?.line === label;
}

/** Navegación de escritorio: un botón por sección del sitio. */
export function NavMenu() {
  const pathname = usePathname();

  return (
    <nav aria-label="Principal" className="hidden lg:block">
      <ul className="flex items-center">
        {nav.map((item) => {
          const active = isNavActive(item.href, item.label, pathname);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cx(
                  "relative flex h-11 items-center whitespace-nowrap px-2.5 font-display text-[1.25rem] font-bold uppercase tracking-wide transition-colors hover:text-amarillo xl:px-3.5 xl:text-[1.375rem]",
                  active ? "text-amarillo" : "text-white/85",
                )}
              >
                {item.short ? (
                  <>
                    <span className="xl:hidden">{item.short}</span>
                    <span className="hidden xl:inline">{item.label}</span>
                  </>
                ) : (
                  item.label
                )}
                {active && (
                  <span aria-hidden className="absolute inset-x-2.5 bottom-0.5 h-0.5 bg-amarillo xl:inset-x-3.5" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

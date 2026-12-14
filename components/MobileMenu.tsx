"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { messages, whatsappLink } from "@/lib/whatsapp";
import { ArrowIcon, CloseIcon, InstagramIcon, MenuIcon, WhatsAppIcon } from "@/components/icons";
import { isNavActive } from "@/components/NavMenu";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    // El foco entra al panel; el primer Tab cae en el primer link.
    panelRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="menu-movil"
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-11 items-center justify-center text-white"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
        <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
      </button>

      <div
        id="menu-movil"
        ref={panelRef}
        hidden={!open}
        tabIndex={-1}
        className="fixed inset-x-0 bottom-0 top-14 z-50 overflow-y-auto bg-grafito"
      >
        <nav
          aria-label="Menú principal"
          className="wrap flex min-h-full flex-col pb-8 pt-4"
          // Cualquier link del menú lo cierra al navegar.
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <ul className="border-t border-white/15">
            {nav.map((item) => {
              const active = isNavActive(item.href, item.label, pathname);
              return (
                <li key={item.href} className="border-b border-white/15">
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`flex items-center justify-between py-4 ${active ? "text-amarillo" : ""}`}
                  >
                    <span className="display text-[2.5rem]">{item.label}</span>
                    <ArrowIcon />
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link href="/configurador" className="btn btn-yellow mt-8 w-full">
            Equipalo a tu gusto <ArrowIcon />
          </Link>

          <div className="mt-auto flex flex-col gap-1 pt-10">
            <a
              href={whatsappLink(messages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center gap-3 text-[1.0625rem]"
            >
              <WhatsAppIcon size={22} /> Escribinos por WhatsApp
            </a>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center gap-3 text-[1.0625rem]"
            >
              <InstagramIcon size={22} /> {site.instagram.handle}
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}

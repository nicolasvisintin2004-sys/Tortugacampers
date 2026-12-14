import Link from "next/link";
import { messages, whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";
import { Logo } from "@/components/ui";
import { MobileMenu } from "@/components/MobileMenu";
import { NavMenu } from "@/components/NavMenu";

export function Header() {
  return (
    <header className="site-header sticky top-0 z-50 border-b border-white/10 bg-grafito text-white print:hidden">
      <div className="wrap flex h-14 items-center justify-between gap-3 lg:h-[4.5rem] lg:gap-4">
        <Link href="/" aria-label="Tortuga Campers, ir al inicio" className="shrink-0">
          <Logo priority className="h-8 w-auto lg:h-10" />
        </Link>

        <NavMenu />

        <div className="flex items-center gap-1.5 lg:gap-2">
          <Link
            href="/configurador"
            className="flex h-11 items-center whitespace-nowrap px-1.5 font-display text-[1.1875rem] font-bold uppercase tracking-wide text-amarillo max-[374px]:hidden lg:hidden"
          >
            Equipalo a tu gusto
          </Link>
          <Link href="/configurador" className="btn btn-yellow btn-sm hidden lg:inline-flex">
            Equipalo a tu gusto
          </Link>
          <a
            href={whatsappLink(messages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center gap-2 px-2.5 text-white transition-colors hover:text-amarillo lg:px-3"
          >
            <WhatsAppIcon size={22} />
            <span className="hidden text-[0.9375rem] font-medium xl:inline">WhatsApp</span>
            <span className="sr-only xl:hidden">Escribinos por WhatsApp</span>
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

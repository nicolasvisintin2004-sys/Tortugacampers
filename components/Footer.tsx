import Link from "next/link";
import { nav, site } from "@/content/site";
import { messages, whatsappLink } from "@/lib/whatsapp";
import { InstagramIcon, MailIcon, WhatsAppIcon } from "@/components/icons";
import { Logo, Pending } from "@/components/ui";

export function Footer() {
  return (
    <footer className="site-footer border-t border-white/10 bg-plomo text-white print:hidden">
      <div className="wrap grid gap-9 py-9 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-12 lg:py-12">
        <div>
          <Logo className="h-14 w-auto lg:h-[4.5rem]" />
          <p className="mt-6 max-w-sm text-white/70">{site.description}</p>
          <Link href="/configurador" className="btn btn-yellow mt-6">
            Equipalo a tu gusto
          </Link>
        </div>

        <nav aria-label="Secciones en el pie">
          <p className="label text-plata">El sitio</p>
          <ul className="mt-3 space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center font-display text-2xl font-bold uppercase tracking-wide hover:text-amarillo"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="label text-plata">Contacto</p>
          <ul className="mt-4 space-y-1 text-[1.0625rem]">
            <li>
              <a
                href={whatsappLink(messages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-3 hover:text-amarillo"
              >
                <WhatsAppIcon size={20} />
                <span>
                  WhatsApp {!site.whatsapp && <Pending />}
                </span>
              </a>
            </li>
            {site.email && (
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex min-h-11 items-center gap-3 break-all hover:text-amarillo"
                >
                  <MailIcon size={20} className="shrink-0" />
                  {site.email}
                </a>
              </li>
            )}
            <li>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-3 hover:text-amarillo"
              >
                <InstagramIcon size={20} />
                {site.instagram.handle}
              </a>
            </li>
          </ul>
          <dl className="mt-6 space-y-3 text-[0.9375rem] text-white/70">
            <div>
              <dt className="label text-plata">Ubicación</dt>
              <dd className="mt-1">{site.location ?? <Pending />}</dd>
            </div>
            <div>
              <dt className="label text-plata">Visitas</dt>
              <dd className="mt-1">
                {site.visit}{" "}
                <a
                  href={whatsappLink(messages.visit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link whitespace-nowrap font-medium text-white hover:text-amarillo"
                >
                  Coordinar una visita
                </a>
              </dd>
            </div>
            <div>
              <dt className="label text-plata">Web</dt>
              <dd className="mt-1">{site.domain ?? <Pending />}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-[0.8125rem] leading-relaxed text-white/55 lg:flex-row lg:items-center lg:justify-between">
          <p>
            Sitio demo. Los datos marcados <Pending /> y los valores de ejemplo se reemplazan antes
            de publicar.
          </p>
          <p>
            Diseñado y desarrollado por{" "}
            <a
              href={site.studioUrl}
              target="_blank"
              rel="noopener"
              className="font-medium text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-amarillo hover:decoration-amarillo"
            >
              {site.studio}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

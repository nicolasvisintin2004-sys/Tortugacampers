import type { Metadata } from "next";
import { deliveries, onTheRoad, site } from "@/content/site";
import { messages, whatsappLink } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { Blueprint, PageHead, Pending, Photo, Value, WithPending } from "@/components/ui";

const description =
  "Las reseñas de quienes ya viajan con su camper Tortuga y las exposiciones donde estuvimos.";

export const metadata: Metadata = {
  title: "Exposiciones",
  description,
  alternates: { canonical: "/exposiciones" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: site.name,
    title: `Exposiciones — ${site.name}`,
    description,
    url: "/exposiciones",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: site.name }],
  },
};

export default function ExposPage() {
  return (
    <>
      <PageHead title="Exposiciones">
        <p>Lo que cuentan quienes ya viajan con su Tortuga, y dónde nos podés ver de cerca.</p>
      </PageHead>

      {/* Reseñas: van primero */}
      <section id="resenas" aria-labelledby="resenas-titulo" className="scroll-mt-20 bg-plomo py-8 text-white lg:py-12">
        <div className="wrap">
          <h2 id="resenas-titulo" className="display text-[clamp(3rem,13vw,5rem)]">
            Reseñas
          </h2>

          <ul className="mt-6 grid gap-6 md:grid-cols-3 lg:gap-8">
            {deliveries.items.map((d, i) => (
              <li key={i}>
                <Reveal delay={i * 0.08} className="flex h-full flex-col">
                  <figure className="flex h-full flex-col">
                    {d.image ? (
                      <Photo image={d.image} sizes="(min-width: 768px) 31vw, 100vw" className="aspect-[4/3]" />
                    ) : (
                      <div className="chamfer-lg flex aspect-[16/9] flex-col items-center justify-center gap-2 border-2 border-dashed border-white/25 p-4 text-center text-white/70 md:aspect-[4/3]">
                        <Blueprint className="w-28 text-white/35 md:w-40" />
                        <p className="text-sm">
                          Foto de la unidad entregada <Pending />
                        </p>
                      </div>
                    )}

                    <p className="label mt-4 text-plata">
                      <Value value={d.model} /> · Pick up <Value value={d.pickup} />
                    </p>

                    <blockquote className="mt-2 flex-1 text-[1.25rem] font-semibold leading-snug">
                      {d.quote ? (
                        <p>“{d.quote}”</p>
                      ) : (
                        <p className="font-normal text-white/70">
                          Reseña del cliente <Pending />
                        </p>
                      )}
                    </blockquote>

                    <figcaption className="mt-3 border-t border-white/15 pt-3 text-[0.9375rem] text-white/70">
                      Cliente <Value value={d.client} /> · Lugar <Value value={d.place} />
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-4 border-t border-white/15 pt-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-white/75">
              ¿Ya viajás con tu Tortuga? Mandanos tu reseña y una foto, y la sumamos acá.
            </p>
            <a
              href={whatsappLink(messages.review)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-yellow shrink-0"
            >
              <WhatsAppIcon size={20} /> Dejar mi reseña
            </a>
          </div>
        </div>
      </section>

      {/* Nosotros: expos, fotos e Instagram */}
      <section id="nosotros" aria-labelledby="nosotros-titulo" className="scroll-mt-20 overflow-hidden bg-grafito py-8 text-white lg:py-12">
        <div className="wrap lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div>
            <h2 id="nosotros-titulo" className="display text-[clamp(3rem,13vw,5rem)]">
              Nosotros
            </h2>
            <ul className="mt-6 border-t-2 border-amarillo">
              {onTheRoad.items.map((item) => (
                <li key={item.title} className="border-b border-white/15 py-4">
                  <h3 className="display text-[1.875rem]">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/75">{item.text}</p>
                  {item.pending && (
                    <p className="mt-2 text-sm text-white/75">
                      <WithPending text={item.pending} />
                    </p>
                  )}
                </li>
              ))}
            </ul>

            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-white mt-6"
            >
              <InstagramIcon size={20} /> Seguinos en {site.instagram.handle}
            </a>
          </div>

          <Reveal className="mt-6 lg:mt-0">
            <ul
              tabIndex={0}
              aria-label="Fotos de Tortuga Campers"
              className="strip -mx-5 scroll-pl-5 gap-3 px-5 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-5 lg:overflow-visible lg:px-0"
            >
              {onTheRoad.images.map((image) => (
                <li key={image.src} className="w-[58vw] max-w-[16rem] shrink-0 snap-start lg:w-auto lg:max-w-none">
                  <Photo image={image} sizes="(min-width: 1024px) 26vw, 58vw" className="aspect-[9/16] lg:aspect-[4/5]" />
                </li>
              ))}
              <li aria-hidden className="w-2 shrink-0 lg:hidden" />
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}

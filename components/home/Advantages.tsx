import { advantages } from "@/content/site";
import { Reveal } from "@/components/motion";
import { Photo, SectionHead } from "@/components/ui";

/**
 * Las 5 ventajas, numeradas como en su posteo y contadas con fotos reales.
 * En el celular se deslizan como un carrusel de Instagram; en desktop,
 * cinco paneles verticales lado a lado.
 */
export function Advantages() {
  return (
    <section aria-labelledby="ventajas-titulo" className="bg-plomo py-8 text-white lg:py-12">
      <div className="wrap">
        <SectionHead
          id="ventajas-titulo"
          title={
            <>
              {/* Corte pedido por Martín: "Tortuga Campers" en el segundo renglón.
                  En el celular la letra baja un poco para que el primero entre entero. */}
              <span className="block whitespace-nowrap text-[clamp(2.25rem,10.6vw,6rem)]">
                5 ventajas de elegir un
              </span>
              <span className="block text-[clamp(2.25rem,10.6vw,6rem)]">Tortuga Campers</span>
            </>
          }
        />
      </div>

      <Reveal>
        <ol
          tabIndex={0}
          aria-label="Las 5 ventajas. Deslizá para verlas."
          className="strip mt-6 scroll-pl-5 gap-4 px-5 pb-2 lg:mx-auto lg:mt-7 lg:grid lg:max-w-[82.5rem] lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-10 lg:pb-0"
        >
          {advantages.map((item, i) => (
            <li
              key={item.title}
              className="w-[76vw] max-w-[21rem] shrink-0 snap-start lg:w-auto lg:max-w-none"
            >
              <Photo
                image={item.image}
                sizes="(min-width: 1024px) 18vw, 76vw"
                className="aspect-[4/5]"
              >
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-plomo/80 to-transparent"
                />
                <span aria-hidden className="display absolute left-4 top-3 text-[5.5rem] leading-[0.8]">
                  {i + 1}
                </span>
              </Photo>
              <h3 className="display mt-5 text-[1.875rem] leading-[0.95] lg:text-[1.75rem]">
                <span className="sr-only">{i + 1}. </span>
                {item.title}
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/75 lg:text-[0.875rem]">{item.text}</p>
            </li>
          ))}
          <li aria-hidden className="w-1 shrink-0 lg:hidden" />
        </ol>
      </Reveal>
    </section>
  );
}

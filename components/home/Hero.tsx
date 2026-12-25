import Link from "next/link";
import { heroPhotos, lines, site, trustStrip } from "@/content/site";
import { HeroStrip } from "@/components/home/HeroStrip";

function Title() {
  return (
    <h1 className="display">
      {/* En la compu, "Donde termina el asfalto," entra en un solo renglón. */}
      <span className="block text-[clamp(3.25rem,15.4vw,5rem)] lg:text-[clamp(4.5rem,6.4vw,7.25rem)]">
        Donde termina
        <br className="lg:hidden" /> el asfalto,
      </span>
      <span className="mt-2 block text-[clamp(2rem,9.4vw,3rem)] text-amarillo lg:mt-3 lg:text-[clamp(3rem,4.4vw,5rem)]">
        empieza la aventura.
      </span>
    </h1>
  );
}

function Intro({ className = "" }: { className?: string }) {
  return (
    <div className={`max-w-[36rem] space-y-3 text-[1.0625rem] leading-relaxed text-white/80 lg:text-lg ${className}`}>
      <p>{site.description}</p>
      <p>{site.focus}</p>
    </div>
  );
}

function LineButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-2.5 sm:flex sm:gap-3 ${className}`}>
      {lines.map((line) => (
        <Link key={line.href} href={line.href} className="btn btn-white max-[389px]:px-3">
          {line.name}
        </Link>
      ))}
    </div>
  );
}

/** Tira de confianza. */
function Trust({ className = "" }: { className?: string }) {
  return (
    <ul
      className={`grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/20 pt-4 lg:flex lg:flex-wrap lg:gap-x-8 ${className}`}
    >
      {trustStrip.map((item, i) => (
        // El primero es una frase larga: ocupa su propia línea.
        <li
          key={item}
          className={`label flex items-start gap-2 text-white/75 ${i === 0 ? "col-span-2 lg:basis-full" : "lg:whitespace-nowrap"}`}
        >
          <span
            aria-hidden
            className="mt-[0.3em] block h-[0.55em] w-[0.55em] shrink-0 bg-amarillo [clip-path:polygon(0_0,100%_0,100%_100%,45%_100%,0_55%)]"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * Portada del inicio: título, tira de fotos apaisadas (la última cortada contra
 * el borde, se abren en grande al tocarlas) y debajo el texto y los botones.
 * Opción elegida por Nico y Martín (diciembre 2026).
 */
export function Hero() {
  return (
    <section className="bg-grafito pb-8 pt-6 text-white lg:pb-12 lg:pt-10">
      <div className="wrap">
        <Title />
      </div>
      <HeroStrip images={heroPhotos} />
      <div className="wrap mt-7 lg:mt-6 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-12">
        <Intro />
        <div className="mt-6 lg:mt-1">
          <LineButtons />
          <Trust className="mt-7" />
        </div>
      </div>
    </section>
  );
}

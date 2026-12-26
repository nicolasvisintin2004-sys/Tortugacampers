"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SiteImage } from "@/content/site";
import { ArrowIcon, CloseIcon } from "@/components/icons";
import { PhotoViewer } from "@/components/model/Gallery";

/**
 * Tira de fotos de la portada (versión "tira"): fotos apaisadas una al lado
 * de la otra, con la última cortada contra el borde para que se note que
 * sigue. Se pasan deslizando o con las flechas (en la compu, a media altura,
 * una en cada punta de la tira), y al tocar una se abre grande.
 */
export function HeroStrip({ images }: { images: SiteImage[] }) {
  const list = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  // Para apagar la flecha que no tiene adónde ir (al principio y al final).
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = list.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = (dir: 1 | -1) => {
    const el = list.current;
    const tile = el?.querySelector("li");
    if (!el || !tile) return;
    el.scrollBy({ left: dir * (tile.getBoundingClientRect().width + 16), behavior: "smooth" });
  };

  return (
    <div className="relative mt-6 [--borde:max(2.5rem,calc((100vw-82.5rem)/2+2.5rem))] lg:mt-8">
      <ul
        ref={list}
        onScroll={update}
        aria-label="Fotos de nuestros campers. Deslizá para verlas."
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-pl-5 pl-5 [scrollbar-width:none] lg:gap-4 lg:scroll-pl-[var(--borde)] lg:pl-[var(--borde)] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, i) => (
          <li key={image.src} className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-[min(27vw,30rem)]">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-pizarra"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={i < 2}
                sizes="(min-width: 1024px) 27vw, (min-width: 640px) 45vw, 78vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                style={{ objectPosition: image.focus }}
              />
              <span className="sr-only">
                Ver la foto {i + 1} de {images.length} en grande
              </span>
            </button>
          </li>
        ))}
        {/* Aire al final, para que la última no quede pegada al borde. */}
        <li aria-hidden className="w-2 shrink-0 lg:w-6" />
      </ul>

      {/* Flechas a media altura de las fotos: una sobre el borde izquierdo de
          la tira y la otra, igual, sobre el derecho. */}
      <button
        type="button"
        onClick={() => move(-1)}
        disabled={atStart}
        className={`${arrow} left-[var(--borde)] -translate-x-1/2`}
      >
        <ArrowIcon className="rotate-180" size={20} />
        <span className="sr-only">Fotos anteriores</span>
      </button>
      <button
        type="button"
        onClick={() => move(1)}
        disabled={atEnd}
        className={`${arrow} right-[var(--borde)] translate-x-1/2`}
      >
        <ArrowIcon size={20} />
        <span className="sr-only">Fotos siguientes</span>
      </button>

      {open !== null && <Lightbox images={images} start={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

const arrow =
  "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-asfalto/85 text-white shadow-lg ring-1 ring-white/25 transition hover:bg-amarillo hover:text-asfalto disabled:pointer-events-none disabled:opacity-40 lg:flex";

/** Las fotos en grande, encima de la página, para irlas pasando de a una. */
function Lightbox({
  images,
  start,
  onClose,
}: {
  images: SiteImage[];
  start: number;
  onClose: () => void;
}) {
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Fotos en grande"
      className="fixed inset-0 z-[60] flex flex-col bg-asfalto/95 text-white"
    >
      <div className="wrap flex h-14 shrink-0 items-center justify-end lg:h-[4.5rem]">
        <button
          ref={close}
          type="button"
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center text-white hover:text-amarillo"
        >
          <CloseIcon size={26} />
          <span className="sr-only">Cerrar</span>
        </button>
      </div>
      <div className="wrap flex flex-1 flex-col justify-center pb-6">
        <PhotoViewer
          groups={[{ label: "Fotos", images }]}
          subject="de Tortuga Campers"
          tabsLabel="Fotos"
          startIndex={start}
          stageClassName="!mt-0 [--alto:calc(100svh-8rem)] lg:h-[calc(100svh-9rem)] lg:[--alto:calc(100svh-9rem)]"
          sizes="100vw"
        />
      </div>
    </div>
  );
}

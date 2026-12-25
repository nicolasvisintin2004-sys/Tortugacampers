"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import type { ImageKind, SiteImage } from "@/content/site";
import { cx } from "@/lib/format";
import { ArrowIcon } from "@/components/icons";

export type PhotoGroup = { label: string; images: SiteImage[] };

const kindNames: Record<ImageKind, string> = {
  exterior: "Exterior",
  interior: "Interior",
  detalle: "Detalles",
};
const ORDER: ImageKind[] = ["exterior", "interior", "detalle"];

/**
 * Visor de fotos con pestañas (una por grupo). Se pasa de foto con las
 * flechas a los costados, con el teclado o deslizando en el celular.
 * Las fotos se muestran enteras, sin recorte, dentro de un alto fijo.
 */
export function PhotoViewer({
  groups,
  subject,
  tabsLabel,
  header,
  stageClassName = "lg:h-[min(72svh,42rem)] lg:[--alto:min(72svh,42rem)]",
  sizes = "(min-width: 1024px) 70vw, 100vw",
  startIndex = 0,
}: {
  groups: PhotoGroup[];
  /** Para leer en voz alta: "Exterior del T-350". */
  subject: string;
  tabsLabel: string;
  /** Va a la izquierda de las pestañas en desktop (título de la sección). */
  header?: ReactNode;
  stageClassName?: string;
  sizes?: string;
  /** Foto con la que abre (la tira de la portada abre en la que se tocó). */
  startIndex?: number;
}) {
  const valid = groups.filter((g) => g.images.length > 0);
  const [group, setGroup] = useState(0);
  const [index, setIndex] = useState(startIndex);
  const touchX = useRef<number | null>(null);

  const items = valid[group]?.images ?? [];
  if (items.length === 0) return null;
  const photo = items[Math.min(index, items.length - 1)];
  const ratio = (photo.width / photo.height).toFixed(4);
  const go = (next: number) => setIndex((next + items.length) % items.length);
  // La foto siguiente se baja antes, para que el paso sea inmediato.
  const nextPhoto = items[(index + 1) % items.length];

  const tabs = valid.length > 1 && (
    <div
      role="group"
      aria-label={tabsLabel}
      className={cx(
        "grid gap-2",
        valid.length === 2 ? "grid-cols-2" : "grid-cols-3",
        header ? "mt-5 lg:mt-0 lg:w-[30rem] lg:shrink-0" : "",
      )}
    >
      {valid.map((g, i) => (
        <button
          key={g.label}
          type="button"
          aria-pressed={group === i}
          onClick={() => {
            setGroup(i);
            setIndex(0);
          }}
          className={cx(
            "flex min-h-[3.25rem] items-center justify-center rounded-lg border-2 px-2 text-center font-display text-[1.25rem] font-bold uppercase leading-none tracking-wide transition-colors sm:text-[1.5rem]",
            group === i
              ? "border-amarillo bg-amarillo text-asfalto"
              : "border-white/30 text-white hover:border-white",
          )}
        >
          {g.label}
        </button>
      ))}
    </div>
  );

  return (
    <>
      {header ? (
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
          {header}
          {tabs}
        </div>
      ) : (
        tabs
      )}

      {/* En el celular el alto deja lugar para el encabezado del sitio, el
          título y las pestañas: todo entra en la pantalla sin scrollear. */}
      <div
        className={cx(
          "mt-3 flex items-center justify-center [--alto:max(16rem,calc(100svh-17rem))] lg:mt-7",
          stageClassName,
        )}
      >
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="galería"
          aria-label={`${valid[group].label} · ${subject}: foto ${index + 1} de ${items.length}. Usá las flechas para pasar.`}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(index + 1);
            if (e.key === "ArrowLeft") go(index - 1);
          }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? index + 1 : index - 1);
            touchX.current = null;
          }}
          className="relative overflow-hidden rounded-lg bg-pizarra"
          style={{
            aspectRatio: `${photo.width} / ${photo.height}`,
            width: `min(100%, calc(var(--alto) * ${ratio}))`,
          }}
        >
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            className="object-cover [animation:foto-entra_0.4s_ease-out]"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(index - 1)}
                className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-asfalto/70 text-white shadow-[0_2px_10px_rgba(0,0,0,0.4)] transition-colors hover:bg-asfalto hover:text-amarillo lg:left-4 lg:h-14 lg:w-14"
              >
                <ArrowIcon className="rotate-180" size={22} />
                <span className="sr-only">Foto anterior</span>
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-asfalto/70 text-white shadow-[0_2px_10px_rgba(0,0,0,0.4)] transition-colors hover:bg-asfalto hover:text-amarillo lg:right-4 lg:h-14 lg:w-14"
              >
                <ArrowIcon size={22} />
                <span className="sr-only">Foto siguiente</span>
              </button>
              <span
                aria-hidden
                className="nums absolute bottom-2 right-2 rounded-md bg-asfalto/75 px-2.5 py-1 text-sm text-white lg:bottom-3 lg:right-3"
              >
                {index + 1} / {items.length}
              </span>
            </>
          )}
        </div>
      </div>

      {nextPhoto && nextPhoto.src !== photo.src && (
        <div aria-hidden className="pointer-events-none fixed -left-[9999px] h-px w-px overflow-hidden">
          <Image
            src={nextPhoto.src}
            alt=""
            width={nextPhoto.width}
            height={nextPhoto.height}
            loading="eager"
            sizes={sizes}
          />
        </div>
      )}
    </>
  );
}

/** Galería del modelo: Exterior, Interior y Detalles. */
export function Gallery({ images, modelName }: { images: SiteImage[]; modelName: string }) {
  const groups = ORDER.map((kind) => ({
    label: kindNames[kind],
    images: images.filter((img) => img.kind === kind),
  }));
  return (
    <section aria-labelledby="galeria-titulo" className="bg-plomo py-8 text-white lg:py-12">
      <div className="wrap">
        <PhotoViewer
          groups={groups}
          subject={`del ${modelName}`}
          tabsLabel="Parte del camper"
          header={
            <div>
              <p className="label text-plata">{modelName} · por fuera y por dentro</p>
              <h2 id="galeria-titulo" className="display mt-4 text-[clamp(3.25rem,14vw,6rem)]">
                Galería
              </h2>
            </div>
          }
        />
      </div>
    </section>
  );
}

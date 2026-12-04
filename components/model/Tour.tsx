"use client";

import Image from "next/image";
import { useState } from "react";
import type { Tour as TourData } from "@/content/site";
import { cx } from "@/lib/format";
import { ArrowIcon } from "@/components/icons";

type Side = "exterior" | "interior";
const sideNames: Record<Side, string> = { exterior: "Exterior", interior: "Interior" };

/**
 * Recorrido del modelo: fotos por fuera y por dentro, con puntos grises
 * sobre cada cosa. Al pasar el mouse, tocar o enfocar un punto aparece
 * el nombre. Las fotos se muestran enteras (sin recorte) para que los
 * puntos caigan siempre en el mismo lugar.
 */
export function Tour({ tour, modelName }: { tour: TourData; modelName: string }) {
  const sides = (["exterior", "interior"] as Side[]).filter((s) => tour[s].length > 0);
  const [side, setSide] = useState<Side>(sides[0]);
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState<number | null>(null);

  const stops = tour[side];
  const stop = stops[index];

  // La foto entra completa en la pantalla, sea vertical u horizontal.
  const ratio = (stop.image.width / stop.image.height).toFixed(4);
  const photoMaxWidth = `min(36rem, calc((100svh - 13rem) * ${ratio}))`;

  const go = (next: number) => {
    setIndex((next + stops.length) % stops.length);
    setActive(null);
  };
  const changeSide = (s: Side) => {
    setSide(s);
    setIndex(0);
    setActive(null);
  };

  return (
    <section aria-labelledby="recorrido-titulo" className="bg-plomo py-8 text-white lg:py-12">
      <div className="wrap lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-start lg:gap-12">
        {/* Columna de texto: título, exterior/interior, paradas y nombres */}
        <div className="lg:sticky lg:top-28">
          <p className="label text-plata">{modelName} · por fuera y por dentro</p>
          <h2 id="recorrido-titulo" className="display mt-4 text-[clamp(3.25rem,14vw,6rem)]">
            Recorrelo
          </h2>
          <p className="mt-4 max-w-md text-[1.0625rem] leading-relaxed text-white/75">
            Tocá los puntos de la foto para ver qué es cada cosa.
          </p>

          {sides.length > 1 && (
            <div role="group" aria-label="Parte del camper" className="mt-7 grid max-w-md grid-cols-2 gap-2">
              {sides.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={side === s}
                  onClick={() => changeSide(s)}
                  className={cx(
                    "flex min-h-[3.25rem] items-center justify-center rounded-lg border-2 font-display text-[1.5rem] font-bold uppercase tracking-wide transition-colors",
                    side === s
                      ? "border-amarillo bg-amarillo text-asfalto"
                      : "border-white/30 text-white hover:border-white",
                  )}
                >
                  {sideNames[s]}
                </button>
              ))}
            </div>
          )}

          <ol className="mt-5 flex flex-wrap gap-x-5 gap-y-1" aria-label={`Fotos del ${sideNames[side].toLowerCase()}`}>
            {stops.map((s, i) => (
              <li key={s.image.src}>
                <button
                  type="button"
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => go(i)}
                  className={cx(
                    "flex min-h-11 items-center gap-2 border-b-2 text-[1.0625rem] font-medium transition-colors",
                    i === index
                      ? "border-amarillo text-white"
                      : "border-transparent text-white/60 hover:text-white",
                  )}
                >
                  <span className="nums text-sm text-plata">{i + 1}</span>
                  {s.title}
                </button>
              </li>
            ))}
          </ol>

          {/* Los mismos nombres en lista: sirven en el celular y con teclado. */}
          <ul className="mt-6 hidden border-t border-white/15 lg:block">
            {stop.hotspots.map((h, i) => (
              <li key={h.label + i} className="border-b border-white/15">
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(i)}
                  className={cx(
                    "flex w-full items-baseline gap-3 py-3 text-left transition-colors",
                    active === i ? "text-amarillo" : "text-white",
                  )}
                >
                  <span
                    aria-hidden
                    className={cx(
                      "mt-1 h-2.5 w-2.5 shrink-0 self-start rounded-full",
                      active === i ? "bg-amarillo" : "bg-niebla",
                    )}
                  />
                  <span>
                    <span className="block text-[1.0625rem] font-semibold leading-snug">{h.label}</span>
                    {h.text && <span className="mt-0.5 block text-sm leading-snug text-white/65">{h.text}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Foto con puntos */}
        <div className="mt-6 lg:mt-0">
          <div
            className="relative mx-auto w-full bg-pizarra lg:ml-auto lg:mr-0"
            style={{ aspectRatio: `${stop.image.width} / ${stop.image.height}`, maxWidth: photoMaxWidth }}
          >
            <Image
              key={stop.image.src}
              src={stop.image.src}
              alt={stop.image.alt}
              fill
              sizes="(min-width: 1024px) 36rem, 100vw"
              className="object-cover [animation:foto-entra_0.45s_ease-out]"
            />

            {stop.hotspots.map((h, i) => {
              const on = active === i;
              const toLeft = h.x > 55;
              return (
                <div
                  key={`${stop.image.src}-${i}`}
                  className={cx("absolute", on ? "z-20" : "z-10")}
                  style={{ left: `${h.x}%`, top: `${h.y}%` }}
                >
                  <button
                    type="button"
                    aria-label={h.text ? `${h.label}. ${h.text}` : h.label}
                    aria-pressed={on}
                    onMouseEnter={() => setActive(i)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(i)}
                    onBlur={() => setActive(null)}
                    onClick={() => setActive(on ? null : i)}
                    className="group absolute left-0 top-0 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
                  >
                    {!on && (
                      <span
                        aria-hidden
                        className="absolute h-7 w-7 rounded-full bg-white/70 [animation:punto-late_2.2s_ease-out_infinite]"
                      />
                    )}
                    <span
                      aria-hidden
                      className={cx(
                        "relative block h-4 w-4 rounded-full border-2 shadow-[0_1px_6px_rgba(0,0,0,0.55)] transition-[transform,background-color] duration-200",
                        on
                          ? "scale-125 border-asfalto bg-amarillo"
                          : "border-white bg-casco group-hover:scale-110",
                      )}
                    />
                  </button>

                  {on && (
                    <div
                      role="status"
                      className={cx(
                        "pointer-events-none absolute top-0 w-max max-w-[11.5rem] -translate-y-1/2 bg-asfalto/95 px-3 py-2 text-white shadow-[0_6px_20px_rgba(0,0,0,0.45)] sm:max-w-[15rem]",
                        toLeft ? "right-4" : "left-4",
                      )}
                    >
                      <p className="text-[0.9375rem] font-semibold leading-snug">{h.label}</p>
                      {h.text && <p className="mt-0.5 text-[0.8125rem] leading-snug text-white/75">{h.text}</p>}
                    </div>
                  )}
                </div>
              );
            })}

          </div>

          {/* Pasar de foto: debajo, para no tapar ningún punto. */}
          {stops.length > 1 && (
            <div
              className="mx-auto mt-3 flex items-center justify-between gap-4 lg:ml-auto lg:mr-0"
              style={{ maxWidth: photoMaxWidth }}
            >
              <p className="label text-plata">
                {sideNames[side]} · {stop.title}
              </p>
              <div className="flex shrink-0 items-center rounded-lg bg-pizarra text-white">
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  className="flex h-12 w-12 items-center justify-center rounded-lg hover:text-amarillo"
                >
                  <ArrowIcon className="rotate-180" />
                  <span className="sr-only">Foto anterior</span>
                </button>
                <span className="nums px-1 text-sm" aria-live="polite">
                  {index + 1} / {stops.length}
                </span>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  className="flex h-12 w-12 items-center justify-center rounded-lg hover:text-amarillo"
                >
                  <ArrowIcon />
                  <span className="sr-only">Foto siguiente</span>
                </button>
              </div>
            </div>
          )}

          {/* En el celular, los nombres van debajo de la foto. */}
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1 lg:hidden">
            {stop.hotspots.map((h, i) => (
              <li key={h.label + i}>
                <button
                  type="button"
                  onClick={() => setActive(active === i ? null : i)}
                  className={cx(
                    "flex min-h-11 w-full items-center gap-2.5 text-left text-[0.9375rem] font-medium leading-tight",
                    active === i ? "text-amarillo" : "text-white/85",
                  )}
                >
                  <span
                    aria-hidden
                    className={cx("h-2.5 w-2.5 shrink-0 rounded-full", active === i ? "bg-amarillo" : "bg-niebla")}
                  />
                  {h.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

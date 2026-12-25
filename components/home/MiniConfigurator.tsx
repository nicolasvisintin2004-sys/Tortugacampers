"use client";

import Link from "next/link";
import { useState } from "react";
import { configurableModels as availableModels, site } from "@/content/site";
import { cx, formatPrice } from "@/lib/format";
import { ArrowIcon } from "@/components/icons";
import { Odometer } from "@/components/Odometer";
import { ExampleTag } from "@/components/ui";

/**
 * Versión corta del configurador: se elige el modelo y se ve el valor base.
 * Los opcionales quedan para el configurador completo (pedido de Martín, para
 * no confundir con dos listas distintas).
 */
export function MiniConfigurator() {
  const [slug, setSlug] = useState(availableModels[0].slug);
  const model = availableModels.find((m) => m.slug === slug)!;
  const price = model.price;
  // Precio todavía sin definir: no se muestra el valor de ejemplo.
  const toDefine = !price || price.toDefine;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-center lg:gap-10">
      <fieldset>
        <legend className="label text-asfalto/80">1 · Elegí el modelo</legend>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {availableModels.map((m) => {
            const active = m.slug === slug;
            return (
              <label
                key={m.slug}
                className={cx(
                  "focus-ring-within flex min-h-[3.75rem] cursor-pointer items-center justify-center rounded-lg border-2 border-asfalto px-2 text-center font-display text-[1.375rem] font-bold uppercase leading-[0.95] tracking-wide transition-colors sm:text-2xl lg:min-h-[5.5rem] lg:text-[2rem]",
                  active ? "bg-asfalto text-amarillo" : "text-asfalto hover:bg-asfalto/10",
                )}
              >
                <input
                  type="radio"
                  name="mini-modelo"
                  value={m.slug}
                  checked={active}
                  onChange={() => setSlug(m.slug)}
                  className="sr-only"
                />
                {m.name}
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Valor: el odómetro */}
      <div className="chamfer-lg flex flex-col justify-between bg-asfalto p-6 text-white lg:p-9">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="label text-casco">2 · Mirá el valor</p>
            {!toDefine && price.status === "ejemplo" && <ExampleTag />}
          </div>
          {toDefine ? (
            <p className="mt-6 font-display text-[clamp(3rem,15vw,4.5rem)] font-extrabold uppercase leading-none text-amarillo">
              A confirmar
            </p>
          ) : (
            <p className="mt-6 flex items-baseline gap-3 text-amarillo">
              <span className="font-display text-[1.75rem] font-bold leading-none tracking-wide">
                {site.currency}
              </span>
              <Odometer
                value={price.amount}
                className="font-display text-[clamp(4.5rem,23vw,7rem)] font-extrabold lg:text-[7.5rem]"
              />
            </p>
          )}
          <p className="sr-only" aria-live="polite">
            {model.name}: {toDefine ? "precio a confirmar" : `desde ${formatPrice(price.amount)}`}
          </p>
          <p className="mt-4 text-[0.9375rem] text-white/70">
            {model.name} · {toDefine ? "precio base a confirmar" : "precio base, desde"}
          </p>
        </div>

        <Link href={`/configurador/${slug}`} className="btn btn-yellow mt-8 w-full">
          Abrir el configurador completo <ArrowIcon className="max-[420px]:hidden" />
        </Link>
      </div>
    </div>
  );
}

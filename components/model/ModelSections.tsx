import Link from "next/link";
import {
  commonEquipment,
  getLine,
  isConfigurable,
  specLabels,
  type Model,
  type SpecKey,
} from "@/content/site";
import { formatPrice } from "@/lib/format";
import { messages, whatsappLink } from "@/lib/whatsapp";
import { ArrowIcon, CheckIcon, ChevronIcon, DownloadIcon, WhatsAppIcon } from "@/components/icons";
import { StatusTag } from "@/components/ModelCard";
import { Blueprint, Pending, PriceFrom, SectionHead, WithPending } from "@/components/ui";
import Image from "next/image";

const listWithY = (items: string[]) =>
  items.length <= 1
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}`;

/* ---------------- 1. Hero del modelo ---------------- */

export function ModelHero({ model }: { model: Model }) {
  return (
    <section className="relative overflow-hidden bg-grafito text-white lg:grid lg:min-h-[min(calc(100svh-4.5rem),38rem)] lg:grid-cols-[minmax(0,1fr)_42vw]">
      <div className="relative h-[42svh] min-h-[17rem] lg:order-2 lg:h-auto lg:min-h-0">
        {model.hero ? (
          <>
            <Image
              src={model.hero.src}
              alt={model.hero.alt}
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
              style={{ objectPosition: model.hero.focus }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-1/2 bg-gradient-to-t from-grafito from-[2%] to-transparent lg:hidden"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-40 bg-gradient-to-r from-grafito to-transparent lg:block"
            />
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-pizarra">
            <Blueprint className="w-[120%] max-w-none text-white/30 lg:w-[110%]" />
            <p className="absolute bottom-24 left-5 text-sm text-white/75 lg:bottom-6 lg:left-8">
              Fotos <Pending />
            </p>
          </div>
        )}
      </div>

      <div className="relative z-10 -mt-20 px-5 pb-8 lg:order-1 lg:mt-0 lg:flex lg:flex-col lg:justify-center lg:pb-10 lg:pl-[max(2.5rem,calc((100vw-82.5rem)/2+2.5rem))] lg:pr-10 lg:pt-10">
        <div className="flex items-center gap-3">
          <StatusTag model={model} />
          <Link href={getLine(model.line).href} className="label text-white/75 hover:text-amarillo">
            {model.line}
          </Link>
        </div>
        <h1
          className={
            // Los nombres largos bajan un punto para entrar en una línea en el celular.
            model.name.length > 7
              ? "display mt-4 text-[clamp(3.5rem,17.5vw,6rem)] lg:text-[clamp(6rem,9.5vw,11rem)]"
              : "display mt-4 text-[clamp(4.75rem,24vw,7rem)] lg:text-[clamp(7rem,11vw,12.5rem)]"
          }
        >
          {model.name}
        </h1>
        {model.heroText !== false &&
          (model.intro ? (
            <>
              <p className="mt-4 max-w-[34rem] text-xl font-medium leading-snug lg:text-2xl">
                <WithPending text={model.forWho} />
              </p>
              <p className="mt-3 hidden max-w-[34rem] leading-relaxed text-white/75 lg:block">
                <WithPending text={model.intro} />
              </p>
            </>
          ) : (
            // Sin bajada aparte: la descripción larga va como texto corrido.
            <p className="mt-5 hidden max-w-[36rem] text-lg leading-relaxed text-white/85 lg:block">
              <WithPending text={model.forWho} />
            </p>
          ))}

        <PriceFrom price={model.price} className="mt-6 lg:mt-7" />
        {model.price?.note && (
          <p className="mt-1.5 text-sm text-white/65">
            <WithPending text={model.price.note} />
          </p>
        )}

        {/* Los modelos por opciones (T-340) no llevan botón acá. */}
        {(isConfigurable(model) || !model.stages) && (
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
          {isConfigurable(model) ? (
            <>
              <Link href={`/configurador/${model.slug}`} className="btn btn-yellow">
                Configurar este modelo <ArrowIcon />
              </Link>
              <a
                href={whatsappLink(messages.model(model.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-graphite !bg-pizarra"
              >
                <WhatsAppIcon size={20} /> Consultar
              </a>
            </>
          ) : (
            <a
              href={whatsappLink(messages.model(model.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-yellow"
            >
              <WhatsAppIcon size={20} /> Consultar
            </a>
          )}
        </div>
        )}

        {/* En el celular la bajada va después de los botones, para que el
            llamado a configurar quede a la vista sin scrollear. */}
        {model.heroText !== false && (
          <p className="mt-7 leading-relaxed text-white/75 lg:hidden">
            <WithPending text={model.intro || model.forWho} />
          </p>
        )}
      </div>
    </section>
  );
}

/* ---------------- 3. Specs ---------------- */

export function ModelSpecs({ model }: { model: Model }) {
  const keys = Object.keys(specLabels) as SpecKey[];
  const confirmed = [
    ...keys
      .filter((k) => model.specs[k] !== null)
      .map((k) => ({ label: specLabels[k], value: model.specs[k] as string })),
    ...model.extraSpecs,
  ];
  const pending = model.specsComplete
    ? []
    : keys.filter((k) => model.specs[k] === null).map((k) => specLabels[k].toLowerCase());

  return (
    <section aria-labelledby="specs-titulo" className="bg-grafito py-8 text-white lg:py-12">
      <div className="wrap lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div>
          <SectionHead id="specs-titulo" eyebrow={model.name} title="Ficha técnica" />
          {model.brochure && (
            <a
              href={model.brochure}
              download
              className="btn btn-white mt-6"
            >
              <DownloadIcon size={20} /> Descargar ficha
              <span className="sr-only"> del {model.name} en PDF</span>
            </a>
          )}
        </div>

        <div className="mt-6 lg:mt-0">
          {confirmed.length > 0 && (
            <dl className="nums border-t-2 border-amarillo">
              {confirmed.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-white/15 py-4 lg:grid-cols-[12rem_1fr]"
                >
                  <dt className="label pt-1 text-plata">{row.label}</dt>
                  <dd className="text-[1.0625rem] font-semibold leading-snug lg:text-xl">{row.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {pending.length > 0 && (
            <div className={confirmed.length > 0 ? "mt-6" : "border-t-2 border-amarillo pt-6"}>
              <p className="text-[1.0625rem] leading-relaxed">
                <span className="font-semibold">
                  {listWithY(pending).replace(/^./, (c) => c.toUpperCase())}
                </span>
                : <Pending />
              </p>
              <a
                href={whatsappLink(messages.spec(model.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-white btn-sm mt-5"
              >
                <WhatsAppIcon size={18} /> Pedir la ficha completa
              </a>
            </div>
          )}

          {model.specsNote && (
            <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-white/80">{model.specsNote}</p>
          )}

          {model.extras && model.extras.length > 0 && (
            <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
              {model.extras.map((extra) => (
                <li key={extra.name} className="flex gap-2.5 leading-relaxed text-white/80">
                  <span aria-hidden className="font-display text-xl font-bold leading-none text-amarillo">
                    *
                  </span>
                  <span>
                    <span className="font-semibold text-white">Opcional {extra.name.charAt(0).toLowerCase() + extra.name.slice(1)}</span>
                    <span className="nums font-semibold text-amarillo"> {formatPrice(extra.price)}</span>
                    {extra.detail && <span className="block text-[0.9375rem] text-white/70">{extra.detail}</span>}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 4. Equipamiento de serie ---------------- */

export function ModelEquipment({ model }: { model: Model }) {
  if (model.hideEquipment) return null;
  return (
    <section aria-labelledby="equipamiento-titulo" className="bg-plomo py-8 text-white lg:py-12">
      <div className="wrap">
        <SectionHead id="equipamiento-titulo" eyebrow="Lo que ya viene" title="Equipamiento de serie" />

        <div className="mt-6 grid gap-12 lg:mt-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div>
            <h3 className="label text-plata">En todos los Tortuga</h3>
            <ul className="mt-4 space-y-3">
              {commonEquipment.map((item) => (
                <li key={item} className="flex gap-3 text-[1.0625rem] font-medium leading-snug">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-amarillo text-asfalto">
                    <CheckIcon size={14} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label text-plata">{model.name}</h3>
            {model.equipment.length > 0 ? (
              <div className="mt-4 border-t-2 border-amarillo">
                {model.equipment.map((group, i) => (
                  <details key={group.title} open={i === 0} className="group border-b border-white/15">
                    <summary className="flex min-h-[4rem] items-center justify-between gap-4 py-3">
                      <span className="display text-[1.75rem]">{group.title}</span>
                      <ChevronIcon className="shrink-0 transition-transform duration-300 group-open:rotate-180" />
                    </summary>
                    <ul className="space-y-2.5 pb-6 pr-4">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-3 leading-snug text-white/80">
                          <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-amarillo" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            ) : (
              <p className="mt-4 border-t-2 border-amarillo pt-5 text-[1.0625rem]">
                Equipamiento del {model.name}: <Pending />
              </p>
            )}
            {model.equipmentNote && (
              <p className="mt-4 text-sm leading-relaxed text-white/65">
                <WithPending text={model.equipmentNote} />
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Etapas (modelos que se arman de a poco) ---------------- */

export function ModelStages({ model }: { model: Model }) {
  if (!model.stages) return null;
  return (
    <section aria-labelledby="etapas-titulo" className="bg-plomo py-8 text-white lg:py-12">
      <div className="wrap lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <SectionHead id="etapas-titulo" title="Armalo a tu ritmo" />
        <ol className="mt-6 border-t-2 border-amarillo lg:mt-0">
          {model.stages.map((stage, i) => (
            <li
              key={stage.name}
              className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-white/15 py-5 lg:grid-cols-[5rem_1fr]"
            >
              <span aria-hidden className="display text-[3.5rem] text-amarillo lg:text-[4.5rem]">
                {i + 1}
              </span>
              <div className="pt-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="display text-[1.875rem]">{stage.name}</h3>
                  {stage.price !== undefined && (
                    <p className="nums font-display text-[1.875rem] font-bold leading-none text-amarillo">
                      {formatPrice(stage.price)}
                    </p>
                  )}
                </div>
                <p className="mt-1.5 leading-relaxed text-white/75">
                  {stage.text ?? (
                    <>
                      Qué incluye: <Pending />
                    </>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Cierre: llamado a configurar ---------------- */

export function ModelCta({ model }: { model: Model }) {
  if (!isConfigurable(model)) {
    return (
      <section className="border-t border-white/10 bg-grafito py-8 text-white lg:py-12">
        <div className="wrap flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="display text-[clamp(3.25rem,14vw,6.5rem)]">
              Consultanos por el modelo {model.name}
            </h2>
            <p className="mt-4 max-w-lg text-[1.0625rem] text-white/75">
              Presioná el botón y te enviamos toda la info en formato PDF por WhatsApp.
            </p>
          </div>
          <a
            href={whatsappLink(messages.moreInfo(model.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-yellow shrink-0"
          >
            <WhatsAppIcon size={20} /> Quiero más info
          </a>
        </div>
      </section>
    );
  }
  return (
    <section className="bg-amarillo py-8 text-asfalto lg:py-12">
      <div className="wrap flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="label text-asfalto/80">{model.name}</p>
          <h2 className="display mt-3 text-[clamp(3.25rem,14vw,6.5rem)]">Equipalo a tu gusto</h2>
          <p className="mt-4 max-w-lg text-[1.0625rem] text-asfalto/85">
            Sumá opcionales y conocé el valor real de la unidad terminada.
          </p>
        </div>
        <Link href={`/configurador/${model.slug}`} className="btn btn-black shrink-0">
          Equipalo a tu gusto <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}

/* ---------------- Página corta: modelos en desarrollo ---------------- */

export function UpcomingModel({ model }: { model: Model }) {
  return (
    <section className="relative flex min-h-[30rem] flex-col justify-end overflow-hidden bg-grafito pb-10 pt-20 text-white lg:min-h-[34rem] lg:pb-14">
      <Blueprint className="pointer-events-none absolute left-1/2 top-[8%] w-[150%] max-w-none -translate-x-1/2 text-white/25 lg:top-[4%] lg:w-[58rem]" />
      <div className="wrap relative">
        <div className="flex items-center gap-3">
          <StatusTag model={model} />
          <Link href={getLine(model.line).href} className="label text-white/75 hover:text-amarillo">
            {model.line}
          </Link>
        </div>
        <h1 className="display mt-5 text-[clamp(4rem,19vw,11rem)]">{model.name}</h1>
        <p className="mt-4 font-display text-[2rem] font-bold uppercase tracking-wide text-amarillo">
          En desarrollo
        </p>
        <p className="mt-3 max-w-md text-[1.0625rem] leading-relaxed text-white/75">
          Todavía no hay fotos ni ficha técnica para mostrar. Dejanos un mensaje y te avisamos
          apenas salga.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappLink(messages.notify(model.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-yellow"
          >
            <WhatsAppIcon size={20} /> Avisame cuando salga
          </a>
          <Link href={getLine(model.line).href} className="btn btn-graphite !bg-pizarra">
            Ver la {model.line}
          </Link>
        </div>
      </div>
    </section>
  );
}

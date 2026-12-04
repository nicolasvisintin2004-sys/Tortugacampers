import Link from "next/link";
import {
  commonEquipment,
  getLine,
  isConfigurable,
  specLabels,
  type ImageKind,
  type Model,
  type SpecKey,
} from "@/content/site";
import { messages, whatsappLink } from "@/lib/whatsapp";
import { ArrowIcon, CheckIcon, ChevronIcon, DownloadIcon, WhatsAppIcon } from "@/components/icons";
import { StatusTag } from "@/components/ModelCard";
import { Blueprint, Pending, Photo, PriceFrom, SectionHead, WithPending } from "@/components/ui";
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
        <p className="mt-4 max-w-[34rem] text-xl font-medium leading-snug lg:text-2xl">
          <WithPending text={model.forWho} />
        </p>
        <p className="mt-3 hidden max-w-[34rem] leading-relaxed text-white/75 lg:block">
          <WithPending text={model.intro} />
        </p>

        <PriceFrom price={model.price} className="mt-6 lg:mt-7" />
        {model.price?.note && (
          <p className="mt-1.5 text-sm text-white/65">
            <WithPending text={model.price.note} />
          </p>
        )}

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
              href={whatsappLink(model.stages ? messages.stages(model.name) : messages.model(model.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-yellow"
            >
              <WhatsAppIcon size={20} /> {model.stages ? "Consultar por etapas" : "Consultar"}
            </a>
          )}
        </div>

        {/* En el celular la bajada va después de los botones, para que el
            llamado a configurar quede a la vista sin scrollear. */}
        <p className="mt-7 leading-relaxed text-white/75 lg:hidden">
          <WithPending text={model.intro} />
        </p>
      </div>
    </section>
  );
}

/* ---------------- 2. Galería ---------------- */

const kindTitles: Record<ImageKind, string> = {
  exterior: "Exterior",
  interior: "Interior",
  detalle: "Detalles",
};

export function ModelGallery({ model }: { model: Model }) {
  // Sin fotos suficientes, la sección no aparece.
  if (model.gallery.length < 2) return null;

  const groups = (["exterior", "interior", "detalle"] as ImageKind[])
    .map((kind) => ({ kind, items: model.gallery.filter((img) => img.kind === kind) }))
    .filter((g) => g.items.length > 0);

  // En desktop todas las fotos forman una sola grilla de 4 columnas;
  // si la última fila queda incompleta, la cierra un acceso al configurador.
  const remaining = isConfigurable(model) ? (4 - (model.gallery.length % 4)) % 4 : 0;
  const spans = ["", "lg:col-span-1", "lg:col-span-2", "lg:col-span-3"];

  return (
    <section aria-labelledby="galeria-titulo" className="bg-grafito py-8 text-white lg:py-12">
      <div className="wrap lg:flex lg:items-baseline lg:justify-between">
        <h2 id="galeria-titulo" className="display text-[clamp(3.25rem,14vw,4rem)] max-lg:mb-10">
          Galería<span className="sr-only"> del {model.name}</span>
        </h2>
        <p className="label hidden text-plata lg:block">{model.gallery.length} fotos</p>
      </div>

      <div className="space-y-9 lg:mx-auto lg:mt-8 lg:grid lg:max-w-[82.5rem] lg:grid-cols-4 lg:gap-5 lg:space-y-0 lg:px-10">
        {groups.map((group) => (
          <div key={group.kind} className="lg:contents">
            <div className="wrap flex items-baseline justify-between lg:hidden">
              <h3 className="display text-[2.5rem]">{kindTitles[group.kind]}</h3>
              <p className="label text-plata">
                {group.items.length} {group.items.length === 1 ? "foto" : "fotos"}
              </p>
            </div>
            <ul
              tabIndex={0}
              aria-label={`Fotos: ${kindTitles[group.kind].toLowerCase()} del ${model.name}`}
              className="strip mt-5 scroll-pl-5 gap-3 px-5 lg:contents"
            >
              {group.items.map((image) => (
                <li
                  key={image.src}
                  className="w-[72vw] max-w-[20rem] shrink-0 snap-start lg:w-auto lg:max-w-none"
                >
                  <Photo image={image} sizes="(min-width: 1024px) 23vw, 72vw" className="aspect-[3/4]">
                    <span
                      aria-hidden
                      className="label absolute left-0 top-0 hidden bg-asfalto/85 px-2.5 py-1.5 text-[0.5625rem] text-white lg:block"
                    >
                      {kindTitles[group.kind]}
                    </span>
                  </Photo>
                </li>
              ))}
              <li aria-hidden className="w-2 shrink-0 lg:hidden" />
            </ul>
          </div>
        ))}

        {remaining > 0 && (
          <Link
            href={`/configurador/${model.slug}`}
            className={`chamfer-lg group hidden flex-col justify-between bg-amarillo p-6 text-asfalto transition-colors hover:bg-[#f7f0a0] lg:flex ${spans[remaining]}`}
          >
            <span className="label">Siguiente paso</span>
            <span>
              <span className="display block text-[3rem]">Armá tu {model.name}</span>
              <span className="mt-4 flex items-center gap-2 font-display text-xl font-bold uppercase tracking-wide">
                Abrir el configurador
                <ArrowIcon className="transition-transform group-hover:translate-x-1" />
              </span>
            </span>
          </Link>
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
  const pending = keys.filter((k) => model.specs[k] === null).map((k) => specLabels[k].toLowerCase());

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
        </div>
      </div>
    </section>
  );
}

/* ---------------- 4. Equipamiento de serie ---------------- */

export function ModelEquipment({ model }: { model: Model }) {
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
            <h3 className="label text-plata">Propio del {model.name}</h3>
            {model.equipment.length > 0 ? (
              <div className="mt-4 border-t-2 border-amarillo">
                {model.equipment.map((group, i) => (
                  <details key={group.title} open={i === 0} className="group border-b border-white/15">
                    <summary className="flex min-h-[4rem] items-center justify-between gap-4 py-3">
                      <span className="display text-[1.75rem]">{group.title}</span>
                      <span className="flex items-center gap-3">
                        <span className="nums text-sm text-plata">{group.items.length}</span>
                        <ChevronIcon className="transition-transform duration-300 group-open:rotate-180" />
                      </span>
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
                Equipamiento propio del {model.name}: <Pending />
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
        <SectionHead id="etapas-titulo" eyebrow={`${model.stages.length} etapas`} title="Armalo a tu ritmo">
          <p>
            Se vende semi-terminado y se completa por etapas, de manera progresiva con tu presupuesto.
          </p>
        </SectionHead>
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
                <h3 className="display text-[1.875rem]">{stage.name}</h3>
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
            <p className="label text-plata">Siguiente paso</p>
            <h2 className="display mt-3 text-[clamp(3.25rem,14vw,6.5rem)]">Consultanos por el {model.name}</h2>
            <p className="mt-4 max-w-lg text-[1.0625rem] text-white/75">
              Escribinos y te pasamos el detalle y el presupuesto por WhatsApp.
            </p>
          </div>
          <a
            href={whatsappLink(model.stages ? messages.stages(model.name) : messages.model(model.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-yellow shrink-0"
          >
            <WhatsAppIcon size={20} /> Escribinos
          </a>
        </div>
      </section>
    );
  }
  return (
    <section className="bg-amarillo py-8 text-asfalto lg:py-12">
      <div className="wrap flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="label text-asfalto/80">Siguiente paso</p>
          <h2 className="display mt-3 text-[clamp(3.25rem,14vw,6.5rem)]">Armá tu {model.name}</h2>
          <p className="mt-4 max-w-lg text-[1.0625rem] text-asfalto/85">
            Sumá opcionales, mirá el total y mandanos el presupuesto por WhatsApp.
          </p>
        </div>
        <Link href={`/configurador/${model.slug}`} className="btn btn-black shrink-0">
          Configurar este modelo <ArrowIcon />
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

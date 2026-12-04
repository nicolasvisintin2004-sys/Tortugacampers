import Link from "next/link";
import { getLine, lines, modelLines } from "@/content/site";
import { messages, whatsappLink } from "@/lib/whatsapp";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";
import { ModelCard, UpcomingCard } from "@/components/ModelCard";
import { Reveal } from "@/components/motion";
import { PageHead, Pending } from "@/components/ui";

/** Página de una línea: sus modelos, las etapas si las tiene y lo que viene. */
export function LinePage({ name }: { name: string }) {
  const line = getLine(name);
  const group = modelLines.find((g) => g.name === name);
  const all = group?.models ?? [];
  const available = all.filter((m) => m.status !== "proximamente");
  const upcoming = all.filter((m) => m.status === "proximamente");
  const staged = available.filter((m) => m.stages);
  const other = lines.find((l) => l.name !== name);

  return (
    <>
      <PageHead title={line.name}>
        <p>{line.intro}</p>
      </PageHead>

      <section aria-label={`Modelos de la ${line.name}`} className="bg-plomo pb-10 pt-7 text-white lg:pb-12 lg:pt-9">
        <div className="wrap">
          <ul className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {available.map((model, i) => (
              <li key={model.slug}>
                <Reveal delay={i * 0.08} className="h-full">
                  <ModelCard model={model} sizes="(min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw" />
                </Reveal>
              </li>
            ))}
            {upcoming.length > 0 && (
              <li className="flex flex-col gap-4">
                <p className="label text-plata">Lo que viene</p>
                {upcoming.map((model) => (
                  <Reveal key={model.slug}>
                    <UpcomingCard model={model} />
                  </Reveal>
                ))}
              </li>
            )}
          </ul>
        </div>
      </section>

      {staged.map((model) => (
        <section
          key={model.slug}
          aria-labelledby={`etapas-${model.slug}`}
          className="bg-grafito py-8 text-white lg:py-12"
        >
          <div className="wrap lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
            <div>
              <p className="label text-plata">{model.name} · por etapas</p>
              <h2 id={`etapas-${model.slug}`} className="display mt-4 text-[clamp(3rem,13vw,5.5rem)]">
                Armalo a tu ritmo
              </h2>
              <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-white/75">{model.intro}</p>
              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={whatsappLink(messages.stages(model.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-yellow"
                >
                  <WhatsAppIcon size={20} /> Consultar por etapas
                </a>
                <Link href={`/modelos/${model.slug}`} className="btn btn-white">
                  Ver el {model.name}
                </Link>
              </div>
            </div>
            <ol className="mt-6 border-t border-white/20 lg:mt-0">
              {model.stages!.map((stage, i) => (
                <li key={stage.name} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-white/20 py-5 lg:grid-cols-[5rem_1fr]">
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
      ))}

      {other && (
        <section className="border-t border-white/10 bg-plomo text-white">
          <Link
            href={other.href}
            className="wrap group flex items-center justify-between gap-6 py-10 lg:py-14"
          >
            <span>
              <span className="label block text-plata">También</span>
              <span className="display mt-2 block text-[clamp(2.75rem,11vw,5rem)] transition-colors group-hover:text-amarillo">
                {other.name}
              </span>
            </span>
            <ArrowIcon size={36} className="shrink-0 text-amarillo transition-transform group-hover:translate-x-2" />
          </Link>
        </section>
      )}
    </>
  );
}

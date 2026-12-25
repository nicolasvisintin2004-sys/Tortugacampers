import Link from "next/link";
import { getLine, lines, modelLines } from "@/content/site";
import { ArrowIcon } from "@/components/icons";
import { ModelCard, UpcomingCard } from "@/components/ModelCard";
import { Reveal } from "@/components/motion";
import { PageHead } from "@/components/ui";

/** Lo que va entre [[ ]] en la bajada se resalta en amarillo. */
const highlight = (text: string) =>
  text.split(/\[\[(.+?)\]\]/).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-amarillo">
        {part}
      </strong>
    ) : (
      part
    ),
  );

/** Página de una línea: sus modelos y lo que viene. */
export function LinePage({ name }: { name: string }) {
  const line = getLine(name);
  const group = modelLines.find((g) => g.name === name);
  const all = group?.models ?? [];
  const available = all.filter((m) => m.status !== "proximamente");
  const upcoming = all.filter((m) => m.status === "proximamente");
  const other = lines.find((l) => l.name !== name);

  return (
    <>
      <PageHead title={line.name}>
        {line.intro && (
          <div className="space-y-3">
            {line.intro.map((paragraph) => (
              <p key={paragraph}>{highlight(paragraph)}</p>
            ))}
          </div>
        )}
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
              // Los que vienen, uno al lado del otro: así la columna no estira
              // la tarjeta del modelo disponible.
              <li className="md:col-span-2 lg:col-span-2">
                <p className="label text-plata">Lo que viene</p>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:gap-8">
                  {upcoming.map((model, i) => (
                    <li key={model.slug}>
                      <Reveal delay={(available.length + i) * 0.08}>
                        <UpcomingCard model={model} />
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </li>
            )}
          </ul>
        </div>
      </section>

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

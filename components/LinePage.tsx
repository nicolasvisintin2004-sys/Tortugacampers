import Link from "next/link";
import { getLine, lines, modelLines } from "@/content/site";
import { ArrowIcon } from "@/components/icons";
import { ModelCard, UpcomingCard } from "@/components/ModelCard";
import { Reveal } from "@/components/motion";
import { PageHead } from "@/components/ui";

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
      <PageHead title={line.name}>{line.intro && <p>{line.intro}</p>}</PageHead>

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

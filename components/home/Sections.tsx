import Link from "next/link";
import { workSteps } from "@/content/site";
import { ArrowIcon } from "@/components/icons";
import { MiniConfigurator } from "@/components/home/MiniConfigurator";
import { Reveal } from "@/components/motion";
import { SectionHead, Value } from "@/components/ui";

/* ---------------- El configurador: queda en negro y amarillo ---------------- */

export function ConfiguratorBand() {
  return (
    <section
      id="armalo"
      aria-labelledby="armalo-titulo"
      className="bg-amarillo py-8 text-asfalto lg:py-12"
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <h2 id="armalo-titulo" className="display text-[clamp(3.25rem,14vw,7rem)]">
            Armalo a tu gusto
          </h2>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-asfalto/85">
            Elegí el modelo, sumale lo que quieras y mirá cómo cambia el número. Cuando te cierre,
            nos mandás el presupuesto por WhatsApp.
          </p>
        </div>
        <Reveal className="mt-6 lg:mt-7">
          <MiniConfigurator />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Cómo trabajamos ---------------- */

export function Process() {
  return (
    <section aria-labelledby="proceso-titulo" className="bg-grafito py-8 text-white lg:py-12">
      <div className="wrap">
        <SectionHead id="proceso-titulo" title="Cómo trabajamos" />

        <ol className="mt-6 grid gap-x-8 md:grid-cols-2 lg:mt-7 lg:grid-cols-4">
          {workSteps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-amarillo pb-6 pt-3 lg:pb-0">
              <Reveal delay={i * 0.07} className="grid grid-cols-[3.25rem_1fr] gap-x-3 lg:block">
                <p aria-hidden className="display text-[4.5rem] text-amarillo lg:text-[6rem]">
                  {i + 1}
                </p>
                <div>
                  <h3 className="display pt-1.5 text-[2rem] lg:mt-3 lg:pt-0">{step.title}</h3>
                  <p className="mt-2.5 max-w-sm leading-relaxed text-white/75 lg:mt-3">{step.text}</p>
                  <p className="mt-3 text-sm font-medium lg:mt-4">
                    <span className="label mr-2 text-plata">Plazo</span>
                    <Value value={step.time} />
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-6 lg:mt-7">
          <Link href="/configurador" className="btn btn-yellow">
            Empezá por el paso 1 <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

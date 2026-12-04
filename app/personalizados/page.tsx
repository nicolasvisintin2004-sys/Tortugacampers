import type { Metadata } from "next";
import { custom, site } from "@/content/site";
import { CustomForm } from "@/components/CustomForm";
import { PageHead, Pending, Photo } from "@/components/ui";

const description =
  "Proyectos especiales de Tortuga Campers: campers fijos o desmontables a medida para pick ups doble o simple cabina.";

export const metadata: Metadata = {
  title: custom.title,
  description,
  alternates: { canonical: "/personalizados" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: site.name,
    title: `${custom.title} — ${site.name}`,
    description,
    url: "/personalizados",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: site.name }],
  },
};

export default function CustomPage() {
  return (
    <>
      <PageHead title={custom.title}>
        <p>{custom.lead}</p>
      </PageHead>

      <section aria-labelledby="proyecto-titulo" className="bg-plomo py-8 text-white lg:py-12">
        <div className="wrap lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
          <div>
            <h2 id="proyecto-titulo" className="display text-[clamp(2.5rem,10vw,3.5rem)]">
              Contanos tu proyecto
            </h2>
            {/* La definición de la marca, una sola vez. */}
            <p className="mt-4 max-w-md text-[1.0625rem] leading-relaxed text-white/75">{site.positioning}</p>
            <p className="mt-4 max-w-md leading-relaxed text-white/75">
              Completá lo que sepas. Con eso ya podemos decirte si se puede y por dónde arrancar.
            </p>
          </div>

          <div className="mt-6 lg:mt-0">
            <CustomForm />
          </div>
        </div>
      </section>

      <section aria-labelledby="hechos-titulo" className="bg-grafito py-8 text-white lg:py-12">
        <div className="wrap">
          <h2 id="hechos-titulo" className="display text-[clamp(2.5rem,10vw,3.5rem)]">
            Proyectos hechos
          </h2>
          {custom.projects.length > 0 ? (
            <ul className="mt-6 grid gap-8 md:grid-cols-3">
              {custom.projects.map((project) => (
                <li key={project.title}>
                  <Photo image={project.image} sizes="(min-width: 768px) 31vw, 100vw" className="aspect-[4/5]" />
                  <h3 className="display mt-5 text-[2rem]">{project.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/75">{project.text}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-[1.0625rem] text-white/75">
              Fotos y descripción de los proyectos <Pending />
            </p>
          )}
        </div>
      </section>
    </>
  );
}

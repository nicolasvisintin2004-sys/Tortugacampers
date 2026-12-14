import type { Metadata } from "next";
import { getLine, modelLines, site } from "@/content/site";
import { LinePage } from "@/components/LinePage";

const line = getLine("Línea Tortuga");
const names = (modelLines.find((g) => g.name === line.name)?.models ?? []).map((m) => m.name);
const description = `Campers de la ${line.name} de ${site.name}: ${names.join(", ")}.`;

export const metadata: Metadata = {
  title: line.name,
  description,
  alternates: { canonical: line.href },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: site.name,
    title: `${line.name} — ${site.name}`,
    description,
    url: line.href,
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: site.name }],
  },
};

export default function LineaTortugaPage() {
  return <LinePage name={line.name} />;
}

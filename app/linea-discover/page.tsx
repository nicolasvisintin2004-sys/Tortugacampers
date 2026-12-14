import type { Metadata } from "next";
import { getLine, site } from "@/content/site";
import { LinePage } from "@/components/LinePage";

const line = getLine("Línea Discover");

export const metadata: Metadata = {
  title: line.name,
  description: line.intro ?? line.name,
  alternates: { canonical: line.href },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: site.name,
    title: `${line.name} — ${site.name}`,
    description: line.intro ?? line.name,
    url: line.href,
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: site.name }],
  },
};

export default function LineaDiscoverPage() {
  return <LinePage name={line.name} />;
}

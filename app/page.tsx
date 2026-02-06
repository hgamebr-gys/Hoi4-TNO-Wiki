import { MDXRemote } from "next-mdx-remote/rsc";
import MapSvg from "../components/MapSvg";
import Sidebar from "../components/Sidebar";
import CommandPalette from "../components/CommandPalette";
import LayerToggle from "../components/LayerToggle";
import { getWorldSvg } from "../lib/map";
import { mdxComponents } from "../lib/mdx-components";

const welcomeContent = `
# Bem-vindo ao Atlas TNO

Explore o mundo alternativo de **The New Order** com um mapa interativo e artigos conectados.

- Passe o mouse sobre regiões para ver facção e ideologia.
- Clique para abrir a wiki contextual.
- Use **Ctrl + K** para buscar rapidamente por países, líderes e eventos.

> "A ordem nunca é estática — ela precisa ser mapeada, entendida e questionada."
`;

export default function HomePage() {
  const svgMarkup = getWorldSvg();

  return (
    <div className="min-h-screen bg-surface-900">
      <CommandPalette />
      <main className="flex min-h-screen flex-col gap-6 p-6">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              TNO Atlas
            </p>
            <h1 className="text-2xl font-semibold text-white">
              Wiki + Mapa Interativo
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <LayerToggle />
            <div className="rounded-full border border-white/10 px-3 py-2 text-xs text-slate-400">
              Ctrl + K
            </div>
          </div>
        </header>
        <section className="grid flex-1 grid-cols-[minmax(0,2.3fr)_minmax(0,1fr)] gap-6">
          <MapSvg svgMarkup={svgMarkup} />
          <Sidebar
            title="Bem-vindo"
            tags={["overview", "starter"]}
            summary="Guia rápido para explorar o mapa e a wiki."
            breadcrumb={[{ label: "Home", href: "/" }]}
          >
            <MDXRemote source={welcomeContent} components={mdxComponents} />
          </Sidebar>
        </section>
      </main>
    </div>
  );
}

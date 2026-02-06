import { MDXRemote } from "next-mdx-remote/rsc";
import MapSvg from "../../../components/MapSvg";
import Sidebar from "../../../components/Sidebar";
import CommandPalette from "../../../components/CommandPalette";
import LayerToggle from "../../../components/LayerToggle";
import { getMdxBySlug, getAllMdxSlugs } from "../../../lib/mdx";
import { getWorldSvg } from "../../../lib/map";
import { mdxComponents } from "../../../lib/mdx-components";
import { slugToTitle } from "../../../lib/utils";

export default function WikiPage({ params }: { params: { slug: string[] } }) {
  const { meta, content } = getMdxBySlug(params.slug);
  const svgMarkup = getWorldSvg();

  const breadcrumb = [
    { label: "Home", href: "/" },
    ...params.slug.map((segment, index) => ({
      label: slugToTitle(segment) ?? segment,
      href: `/wiki/${params.slug.slice(0, index + 1).join("/")}`
    }))
  ];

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
              {meta.title}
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
            title={meta.title}
            tags={meta.tags ?? []}
            summary={meta.summary}
            breadcrumb={breadcrumb}
          >
            <MDXRemote source={content} components={mdxComponents} />
          </Sidebar>
        </section>
      </main>
    </div>
  );
}

export function generateStaticParams() {
  return getAllMdxSlugs().map((slug) => ({ slug }));
}

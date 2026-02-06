"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import { usePathname, useRouter } from "next/navigation";
import regionsData from "../data/map/regions.json";
import { factionClassMap, ideologyClassMap } from "../lib/map";
import { useTnoStore } from "../lib/store";
import Tooltip from "./Tooltip";

type MapSvgProps = {
  svgMarkup: string;
};

type TooltipState = {
  title: string;
  subtitle: string;
  meta: string;
  x: number;
  y: number;
  visible: boolean;
};

const regions = regionsData as Record<
  string,
  { name: string; slug: string; faction: string; ideology: string }
>;

export default function MapSvg({ svgMarkup }: MapSvgProps) {
  const router = useRouter();
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<TooltipState>({
    title: "",
    subtitle: "",
    meta: "",
    x: 0,
    y: 0,
    visible: false
  });

  const hoveredRegionId = useTnoStore((state) => state.hoveredRegionId);
  const selectedRegionId = useTnoStore((state) => state.selectedRegionId);
  const activeLayer = useTnoStore((state) => state.activeLayer);
  const setHoveredRegion = useTnoStore((state) => state.setHoveredRegion);
  const setSelectedRegion = useTnoStore((state) => state.setSelectedRegion);

  const regionIds = useMemo(() => Object.keys(regions), []);

  useEffect(() => {
    regionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.add("map-region");
      el.addEventListener("mouseenter", () => setHoveredRegion(id));
      el.addEventListener("mouseleave", () => setHoveredRegion(null));
      el.addEventListener("click", () => {
        setSelectedRegion(id);
        router.push(`/wiki/${regions[id].slug}`);
      });
    });

    return () => {
      regionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.replaceWith(el.cloneNode(true));
      });
    };
  }, [regionIds, router, setHoveredRegion, setSelectedRegion]);

  useEffect(() => {
    if (!pathname.startsWith("/wiki/")) return;
    const slug = pathname.replace("/wiki/", "");
    const matched = regionIds.find((id) => regions[id].slug === slug) ?? null;
    if (matched !== selectedRegionId) {
      setSelectedRegion(matched);
    }
  }, [pathname, regionIds, selectedRegionId, setSelectedRegion]);

  useEffect(() => {
    regionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.toggle("is-hovered", hoveredRegionId === id);
      el.classList.toggle("is-selected", selectedRegionId === id);

      el.classList.remove(
        ...Object.values(factionClassMap),
        ...Object.values(ideologyClassMap)
      );

      if (activeLayer === "faction") {
        const cls = factionClassMap[regions[id].faction];
        if (cls) el.classList.add(cls);
      }
      if (activeLayer === "ideology") {
        const cls = ideologyClassMap[regions[id].ideology];
        if (cls) el.classList.add(cls);
      }
    });
  }, [activeLayer, hoveredRegionId, regionIds, selectedRegionId]);

  const onMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const x = Math.min(event.clientX - rect.left + 16, rect.width - 220);
    const y = Math.min(event.clientY - rect.top + 16, rect.height - 80);
    if (hoveredRegionId && regions[hoveredRegionId]) {
      const region = regions[hoveredRegionId];
      setTooltip({
        title: region.name,
        subtitle: region.faction,
        meta: region.ideology,
        x,
        y,
        visible: true
      });
    } else {
      setTooltip((prev) => ({ ...prev, visible: false }));
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="relative h-full w-full overflow-hidden rounded-3xl border border-white/10 bg-surface-800/60 shadow-soft"
      onMouseMove={onMouseMove}
    >
      <TransformWrapper minScale={0.8} maxScale={2.5} centerOnInit>
        <TransformComponent wrapperClass="h-full w-full">
          <div
            className="h-full w-full p-6"
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        </TransformComponent>
      </TransformWrapper>
      <Tooltip
        title={tooltip.title}
        subtitle={tooltip.subtitle}
        meta={tooltip.meta}
        isVisible={tooltip.visible}
        style={{ transform: `translate(${tooltip.x}px, ${tooltip.y}px)` }}
      />
    </div>
  );
}

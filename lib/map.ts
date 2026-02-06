import fs from "fs";
import path from "path";

export type RegionMeta = {
  name: string;
  slug: string;
  faction: string;
  ideology: string;
  tags: string[];
};

export type RegionDictionary = Record<string, RegionMeta>;

const MAP_ROOT = path.join(process.cwd(), "data", "map");

export function getRegions(): RegionDictionary {
  const filePath = path.join(MAP_ROOT, "regions.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as RegionDictionary;
}

export function getWorldSvg(): string {
  const filePath = path.join(MAP_ROOT, "world.svg");
  return fs.readFileSync(filePath, "utf-8");
}

export const factionClassMap: Record<string, string> = {
  Einheitspakt: "layer-faction-einheitspakt",
  OFN: "layer-faction-ofn",
  "Co-Prosperity Sphere": "layer-faction-co-prosperity"
};

export const ideologyClassMap: Record<string, string> = {
  "National Socialism": "layer-ideo-natsoc",
  "Liberal Democracy": "layer-ideo-liberal-democracy",
  "Military Dictatorship": "layer-ideo-military-dictatorship"
};

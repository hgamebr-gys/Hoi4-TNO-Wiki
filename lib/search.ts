import fs from "fs";
import path from "path";

export type SearchItem = {
  title: string;
  slug: string;
  type: "country" | "leader" | "event";
  keywords: string[];
};

export function getSearchIndex(): SearchItem[] {
  const filePath = path.join(process.cwd(), "data", "map", "search-index.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as SearchItem[];
}

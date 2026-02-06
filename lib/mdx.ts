import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type MdxMeta = {
  title: string;
  tags: string[];
  summary: string;
};

const CONTENT_ROOT = path.join(process.cwd(), "content");

export function resolveMdxPath(slug: string[]) {
  return path.join(CONTENT_ROOT, ...slug) + ".mdx";
}

export function getMdxBySlug(slug: string[]) {
  const filePath = resolveMdxPath(slug);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const processed = content.replace(/\[\[([^\]]+)\]\]/g, (_match, inner) => {
    return `[${inner}](/wiki/${inner})`;
  });

  return {
    meta: data as MdxMeta,
    content: processed
  };
}

export function getAllMdxSlugs() {
  const entries: string[][] = [];
  const walk = (dir: string, prefix: string[] = []) => {
    const files = fs.readdirSync(dir);
    files.forEach((file) => {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        walk(fullPath, [...prefix, file]);
      } else if (file.endsWith(".mdx")) {
        entries.push([...prefix, file.replace(/\.mdx$/, "")]);
      }
    });
  };
  walk(CONTENT_ROOT);
  return entries;
}

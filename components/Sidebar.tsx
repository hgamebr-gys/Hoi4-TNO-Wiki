"use client";

import { motion } from "framer-motion";
import Breadcrumb, { type BreadcrumbItem } from "./Breadcrumb";

export type SidebarProps = {
  title: string;
  tags: string[];
  summary?: string;
  breadcrumb: BreadcrumbItem[];
  children: React.ReactNode;
};

export default function Sidebar({
  title,
  tags,
  summary,
  breadcrumb,
  children
}: SidebarProps) {
  return (
    <motion.aside
      className="card h-full w-full overflow-y-auto p-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex flex-col gap-4">
        <Breadcrumb items={breadcrumb} />
        <div>
          <h1 className="text-2xl font-semibold text-white">{title}</h1>
          {summary && (
            <p className="mt-2 text-sm text-slate-300">{summary}</p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 px-2 py-1 text-xs text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="prose prose-invert max-w-none prose-headings:font-semibold prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg prose-p:text-sm prose-a:text-accent-soft prose-blockquote:border-accent prose-code:rounded prose-code:bg-surface-700/60 prose-code:px-1 prose-code:py-0.5">
          {children}
        </div>
      </div>
    </motion.aside>
  );
}

import type { MDXComponents } from "@mdx-js/react";
import Link from "next/link";

export const mdxComponents: MDXComponents = {
  a: ({ href = "", children }) => (
    <Link href={href} className="text-accent-soft hover:text-white">
      {children}
    </Link>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-accent pl-4 text-slate-300">
      {children}
    </blockquote>
  )
};

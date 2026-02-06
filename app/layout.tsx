import "../styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TNO Atlas Wiki",
  description: "Wiki + mapa interativo para Hearts of Iron IV — The New Order"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-surface-900 text-slate-100">
        {children}
      </body>
    </html>
  );
}

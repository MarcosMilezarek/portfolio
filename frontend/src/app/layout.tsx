import type { Metadata } from "next";
import type { ReactNode } from "react";
import { montserrat, jetbrainsMono } from "./fontes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marcos Milezarek",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${montserrat.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

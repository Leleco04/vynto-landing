import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vynto | Gestão para clínicas veterinárias",
  description:
    "Vynto organiza agenda, prontuário, lembretes no WhatsApp, estoque e financeiro da sua clínica veterinária em um sistema simples.",
  openGraph: {
    title: "Vynto | Gestão completa para sua clínica veterinária",
    description:
      "Sistema de gestão para clínicas veterinárias com agenda digital, prontuário eletrônico, WhatsApp, estoque e financeiro.",
    url: "https://vynto.app",
    siteName: "Vynto",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vynto | Gestão para clínicas veterinárias",
    description:
      "Agenda, prontuário, lembretes automáticos no WhatsApp e muito mais para sua clínica veterinária.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

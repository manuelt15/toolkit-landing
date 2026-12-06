import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { themeScript } from "@/components/site/theme-script";

// next/font descarga la fuente al compilar y la sirve desde el propio sitio:
// el navegador del visitante nunca pide nada a Google.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const DESCRIPTION =
  "Un comando que monta tu proyecto para Claude Code, Codex o Hermes: módulos, skills explicadas y un cierre de sesión que deja dicho qué sigue.";

export const metadata: Metadata = {
  metadataBase: new URL("https://toolkit-landing-delta.vercel.app"),
  title: "tk: proyectos con agentes",
  description: DESCRIPTION,
  openGraph: {
    title: "tk: proyectos con agentes",
    description: DESCRIPTION,
    siteName: "tk",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Portada de tk: Empieza proyectos con agentes. Sin partir de cero. Junto a un terminal con el asistente.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "tk: proyectos con agentes",
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: el script de tema pone la clase "dark" antes de que React hidrate
    <html lang="es" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

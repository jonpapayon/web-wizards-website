import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { meta } from "@/content/home";
import "./globals.css";

// Display y texto: Archivo variable, con eje de ancho (62-125) para el contraste de escalas
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

// Etiquetas, números y datos
const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const { title, description } = meta;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.webwizards.click"),
  title,
  description,
  alternates: { canonical: "/" },
  verification: {
    google: "AOXb81IO-5pSXAdAXw9wdQvvahH6U979XwAgEho5LsM",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Web Wizards",
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f1e8",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${archivo.variable} ${plexMono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}

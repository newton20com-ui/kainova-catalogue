import Professional from "./Professional";
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppProvider } from "@/components/whatsapp/WhatsAppContext";
import { WhatsAppModal } from "@/components/whatsapp/WhatsAppModal";
import { siteConfig } from "@/config/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline} | Catalogue professionnel`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Catalogue numérique professionnel de KALYA ÉQUIPEMENTS au Burkina Faso : énergie solaire, matériel électrique, pompage hydraulique, outillage industriel et informatique.",
  keywords: [
    "équipements professionnels Burkina Faso",
    "matériel solaire Ouagadougou",
    "pompage hydraulique",
    "outillage industriel",
    "catalogue numérique",
    "KAINOVA WEB",
  ],
  authors: [{ name: "KAINOVA WEB" }],
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  robots: "noindex, nofollow", // Démonstration commerciale
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#F7F8F6] text-[#102238] font-sans">
        <Professional><WhatsAppProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppModal />
        </WhatsAppProvider></Professional>
      </body>
    </html>
  );
}


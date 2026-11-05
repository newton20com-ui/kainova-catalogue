import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogueView } from "@/components/catalogue/CatalogueView";
import { siteConfig } from "@/config/site";
import { Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "Catalogue des équipements professionnels",
  description:
    "Explorez nos 20 références d'équipements pour professionnels au Burkina Faso : énergie solaire, matériel électrique, pompage hydraulique, outillage industriel et informatique.",
};

export default function CataloguePage() {
  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* En-tête de la page catalogue */}
        <div className="bg-white rounded-2xl border border-[#E2E7EA] p-6 sm:p-8 shadow-xs">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E87837] mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Catalogue officiel de démonstration</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102238] tracking-tight">
            Catalogue des équipements professionnels
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#526172] max-w-2xl leading-relaxed">
            Consultez nos 20 références réparties en 5 domaines techniques. Chaque fiche détaille les
            caractéristiques et vous permet de demander les conditions tarifaires directement sur WhatsApp.
          </p>
        </div>

        {/* Composant interactif enveloppé dans un Suspense */}
        <Suspense
          fallback={
            <div className="p-12 text-center text-sm text-[#526172]">
              Chargement du catalogue des équipements...
            </div>
          }
        >
          <CatalogueView />
        </Suspense>
      </div>
    </div>
  );
}

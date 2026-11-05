import React from "react";
import Link from "next/link";
import { getFeaturedProducts } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { ArrowRight, Sparkles } from "lucide-react";

export function FeaturedProducts() {
  const featured = getFeaturedProducts().slice(0, 6);

  return (
    <section className="py-14 sm:py-20 bg-[#F7F8F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E87837] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Aperçu du catalogue</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102238] tracking-tight">
              Équipements sélectionnés
            </h2>
            <p className="mt-2 text-sm text-[#526172]">
              Un échantillon de 6 matériels représentatifs parmi nos 20 références au catalogue.
            </p>
          </div>

          <Link
            href="/catalogue"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#102238] hover:bg-[#172F49] text-white shadow-xs transition-colors shrink-0"
          >
            <span>Voir les 20 références</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Grille des 6 produits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

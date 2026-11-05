import React from "react";
import Link from "next/link";
import { categories } from "@/data/categories";
import { SunMedium, Zap, Droplets, Wrench, Network, ArrowRight } from "lucide-react";

// Mappage des icônes Lucide
const iconMap: Record<string, React.ReactNode> = {
  SunMedium: <SunMedium className="w-6 h-6 text-[#E87837]" />,
  Zap: <Zap className="w-6 h-6 text-[#172F49]" />,
  Droplets: <Droplets className="w-6 h-6 text-[#0284C7]" />,
  Wrench: <Wrench className="w-6 h-6 text-[#475569]" />,
  Network: <Network className="w-6 h-6 text-[#0D9488]" />,
};

export function CategoriesGrid() {
  return (
    <section className="py-14 sm:py-20 bg-white border-b border-[#E2E7EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Titre de section */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E87837] mb-2">
              <span>Organisation par domaines techniques</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102238] tracking-tight">
              Nos 5 domaines d&apos;équipements
            </h2>
          </div>
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E87837] hover:underline"
          >
            <span>Voir l&apos;ensemble du catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Grille des 5 catégories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/catalogue?categorie=${category.id}`}
              className="group relative flex flex-col justify-between p-6 rounded-2xl bg-[#F7F8F6] border border-[#E2E7EA] hover:bg-white hover:border-[#102238]/30 hover:shadow-md transition-all duration-300"
            >
              <div>
                {/* Icône */}
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-200 mb-4">
                  {iconMap[category.iconName] || <SunMedium className="w-6 h-6 text-[#E87837]" />}
                </div>

                {/* Nom */}
                <h3 className="font-bold text-base text-[#102238] group-hover:text-[#E87837] transition-colors">
                  {category.name}
                </h3>

                {/* Description courte */}
                <p className="mt-2 text-xs text-[#526172] leading-relaxed line-clamp-3">
                  {category.shortDescription}
                </p>
              </div>

              {/* Pied de carte */}
              <div className="mt-6 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs font-semibold text-[#102238]">
                <span className="text-[#526172] font-mono text-[11px]">{category.badgeText}</span>
                <span className="inline-flex items-center gap-1 text-[#E87837] group-hover:translate-x-1 transition-transform">
                  <span>Explorer</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

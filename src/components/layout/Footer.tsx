import React from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { categories } from "@/data/categories";
import { siteConfig } from "@/config/site";
import { MapPin, Phone, ShieldCheck, Sparkles, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#102238] text-white pt-14 pb-8 border-t border-[#172F49]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#172F49]">
          {/* Bloc Marque */}
          <div className="md:col-span-5 space-y-4">
            <Logo variant="light" />
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-300 pt-1">
              <MapPin className="w-4 h-4 text-[#E87837] shrink-0" />
              <span>{siteConfig.location}</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#172F49] text-xs text-slate-200 border border-slate-700">
              <ShieldCheck className="w-4 h-4 text-[#E87837]" />
              <span>{siteConfig.fictionalNotice}</span>
            </div>
          </div>

          {/* Catégories de matériel */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-wider text-[#E87837]">
              Domaines d&apos;équipements
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/catalogue?categorie=${cat.id}`}
                    className="hover:text-white hover:underline transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Accès rapide et Contact */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-wider text-[#E87837]">
              Accès au catalogue
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Page d&apos;accueil
                </Link>
              </li>
              <li>
                <Link href="/catalogue" className="hover:text-white transition-colors">
                  Tous les équipements (20 références)
                </Link>
              </li>
            </ul>

            <div className="pt-3">
              <span className="block text-xs text-slate-400 mb-1">Assistance commerciale :</span>
              <span className="text-xs font-mono text-slate-200">
                Contact direct via WhatsApp
              </span>
            </div>
          </div>
        </div>

        {/* Bas de page et crédits discrets */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {siteConfig.name} — Démonstration commerciale.</p>
          <div className="flex items-center gap-1.5 text-slate-300">
            <Sparkles className="w-3.5 h-3.5 text-[#E87837]" />
            <span>Offre KAINOVA Catalogue — à partir de 70 000 FCFA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

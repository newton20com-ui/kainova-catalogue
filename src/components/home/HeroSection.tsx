"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, CheckCircle2, MessageSquare, Zap, Sun, Award } from "lucide-react";
import { useWhatsApp } from "@/components/whatsapp/WhatsAppContext";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  const { openWhatsApp } = useWhatsApp();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#102238] via-[#102238] to-[#172F49] text-white pt-12 pb-16 lg:pt-20 lg:pb-24">
      {/* Texture géométrique subtile */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFFFFF" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Colonne Gauche : Argumentaire commercial */}
          <div className="lg:col-span-7 space-y-6">
            {/* Badge de positionnement */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs text-xs font-semibold text-orange-200">
              <span className="w-2 h-2 rounded-full bg-[#E87837]" />
              <span>{siteConfig.location} — Distribution de matériels professionnels</span>
            </div>

            {/* Titre principal imposé */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
              Des équipements professionnels pour donner vie à vos projets.
            </h1>

            {/* Sous-titre officiel */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl">
              Découvrez notre sélection de matériels solaires, électriques, hydrauliques, industriels et
              informatiques. Identifiez les équipements adaptés à vos besoins et contactez-nous
              facilement pour plus d&apos;informations.
            </p>

            {/* Actions principales */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                href="/catalogue"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm bg-[#E87837] hover:bg-[#D06325] text-white shadow-md hover:shadow-lg transition-all transform active:scale-95"
              >
                <span>Découvrir les produits</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() => openWhatsApp()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm bg-white/10 hover:bg-white/15 text-white border border-white/20 backdrop-blur-xs transition-all active:scale-95"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
                <span>Nous contacter</span>
              </button>
            </div>

            {/* Garanties et périmètre commercial KAINOVA */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-slate-300">
              {siteConfig.statsHighlight.map((item, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-bold text-white text-sm">{item.value}</span>
                  <span className="text-slate-400 text-[11px] mt-0.5">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Colonne Droite : Composition visuelle des équipements */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Carte visuelle principale */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-800">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1000&q=80"
                    alt="Installations d'équipements solaires et industriels"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102238] via-transparent to-transparent opacity-80" />
                </div>

                {/* Encadré d'information superposé */}
                <div className="p-5 bg-[#102238]/95 backdrop-blur-md border-t border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#E87837]">
                      Sélection professionnelle
                    </span>
                    <span className="text-[11px] font-mono text-slate-300">20 Références</span>
                  </div>
                  <h4 className="text-sm font-bold text-white">
                    Énergie solaire • Pompage • Électricité • Industrie
                  </h4>
                  <p className="text-xs text-slate-300 mt-1 leading-snug">
                    Fiches complètes avec spécifications techniques et demande de tarif directe.
                  </p>
                </div>
              </div>

              {/* Badge flottant bas gauche */}
              <div className="absolute -bottom-4 -left-3 sm:-left-5 bg-white text-[#102238] p-3.5 rounded-xl shadow-xl border border-slate-200 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-orange-100 flex items-center justify-center text-[#E87837] shrink-0 font-bold">
                  K
                </div>
                <div>
                  <span className="text-xs font-extrabold block text-[#102238]">
                    KALYA ÉQUIPEMENTS
                  </span>
                  <span className="text-[10px] text-[#526172] block font-medium">
                    {siteConfig.tagline}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

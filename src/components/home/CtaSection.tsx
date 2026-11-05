"use client";

import React from "react";
import Link from "next/link";
import { MessageSquare, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { useWhatsApp } from "@/components/whatsapp/WhatsAppContext";
import { siteConfig } from "@/config/site";

export function CtaSection() {
  const { openWhatsApp } = useWhatsApp();

  return (
    <section className="py-14 sm:py-20 bg-gradient-to-br from-[#102238] to-[#172F49] text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-orange-200">
          <Sparkles className="w-3.5 h-3.5 text-[#E87837]" />
          <span>Assistance technique & devis rapide</span>
        </div>

        {/* Titre officiel */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white max-w-2xl mx-auto">
          Vous recherchez un équipement pour votre activité ?
        </h2>

        {/* Texte explicatif court */}
        <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
          Contactez notre équipe en précisant le type de matériel, la puissance ou l&apos;application
          souhaitée. Nous vous répondons rapidement avec les caractéristiques et les conditions de
          disponibilité.
        </p>

        {/* Boutons d'action */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => openWhatsApp()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg transition-all transform active:scale-95"
          >
            <MessageSquare className="w-5 h-5 fill-white" />
            <span>Nous écrire sur WhatsApp</span>
          </button>

          <Link
            href="/catalogue"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm bg-white/10 hover:bg-white/15 text-white border border-white/20 transition-all"
          >
            <span>Consulter le catalogue complet</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="pt-4 text-xs text-slate-400">
          {siteConfig.location} • {siteConfig.fictionalNotice}
        </div>
      </div>
    </section>
  );
}

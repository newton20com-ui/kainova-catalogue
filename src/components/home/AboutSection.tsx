import React from "react";
import { siteConfig } from "@/config/site";
import { ShieldCheck, Target, Layers, MapPin } from "lucide-react";

export function AboutSection() {
  return (
    <section className="py-14 sm:py-20 bg-white border-y border-[#E2E7EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Bloc texte */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E87837]">
              <span>Vocation & Démarche</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102238] tracking-tight">
              Fournisseur multispécialiste au service des professionnels
            </h2>

            <p className="text-sm sm:text-base text-[#526172] leading-relaxed">
              Basée à {siteConfig.city}, <strong>{siteConfig.name}</strong> a pour vocation de
              mettre à disposition des entreprises, techniciens indépendants et installateurs du
              Burkina Faso des matériels fiables et directement adaptés aux contraintes locales
              d&apos;exploitation.
            </p>

            <p className="text-sm sm:text-base text-[#526172] leading-relaxed">
              Qu&apos;il s&apos;agisse de sécuriser l&apos;alimentation électrique d&apos;un bâtiment,
              de dimensionner un système de pompage d&apos;eau pour une exploitation agricole ou
              d&apos;équiper un atelier d&apos;outillages robustes, notre catalogue rassemble des
              équipements soigneusement sélectionnés avec une information technique claire.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
              <div className="p-4 rounded-xl bg-[#F7F8F6] border border-[#E2E7EA]">
                <Target className="w-5 h-5 text-[#E87837] mb-2" />
                <h4 className="text-xs font-bold text-[#102238]">Spécifications claires</h4>
                <p className="text-[11px] text-[#526172] mt-1 leading-normal">
                  Des fiches techniques précises pour guider le choix des installateurs.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F7F8F6] border border-[#E2E7EA]">
                <Layers className="w-5 h-5 text-[#102238] mb-2" />
                <h4 className="text-xs font-bold text-[#102238]">Approche multispécialiste</h4>
                <p className="text-[11px] text-[#526172] mt-1 leading-normal">
                  Solaire, électrique, hydraulique, outillage et informatique sous un même toit.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F7F8F6] border border-[#E2E7EA]">
                <ShieldCheck className="w-5 h-5 text-[#25D366] mb-2" />
                <h4 className="text-xs font-bold text-[#102238]">Contact direct</h4>
                <p className="text-[11px] text-[#526172] mt-1 leading-normal">
                  Demandes de disponibilité et devis traitées rapidement via WhatsApp.
                </p>
              </div>
            </div>
          </div>

          {/* Bloc encadré de démonstration */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#102238] text-white space-y-4 shadow-xl border border-[#172F49]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E87837]" />
                <span className="text-xs uppercase font-bold tracking-wider text-slate-300">
                  Cadre de la démonstration
                </span>
              </div>

              <h3 className="text-xl font-bold text-white">
                Comment ce catalogue valorise votre entreprise
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Ce site vitrine illustre l&apos;offre commerciale <strong>KAINOVA Catalogue</strong>.
                Il permet à tout fournisseur d&apos;équipements au Burkina Faso de disposer d&apos;un
                catalogue moderne, accessible sur mobile, sans dépendre d&apos;une plateforme complexe
                ni payer des commissions intermédiaires.
              </p>

              <div className="p-3.5 rounded-xl bg-[#172F49] text-xs text-slate-200 border border-slate-700 space-y-1">
                <span className="font-semibold text-white block">
                  Périmètre de l&apos;offre de base (dès 70 000 FCFA) :
                </span>
                <p className="text-slate-300 text-[11px]">
                  Jusqu&apos;à 20 références, 5 catégories, fiches détaillées, adaptation mobile
                  optimale et prise de contact instantanée sur WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

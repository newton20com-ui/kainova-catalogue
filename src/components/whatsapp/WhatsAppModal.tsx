"use client";

import React, { useState } from "react";
import { useWhatsApp } from "./WhatsAppContext";
import { MessageSquare, Copy, Check, X, Info, ExternalLink, ShieldAlert } from "lucide-react";
import { siteConfig } from "@/config/site";

export function WhatsAppModal() {
  const { modalData, closeWhatsApp } = useWhatsApp();
  const [copied, setCopied] = useState(false);

  if (!modalData.isOpen) return null;

  const messageText = modalData.customMessage || siteConfig.whatsapp.defaultMessage;
  const encodedMessage = encodeURIComponent(messageText);
  const simulatedUrl = `https://wa.me/[NUMÉRO_DU_CLIENT]?text=${encodedMessage.slice(0, 70)}...`;

  const handleCopy = () => {
    navigator.clipboard.writeText(messageText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#102238]/70 backdrop-blur-sm animate-fade-in"
    >
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#E2E7EA] overflow-hidden">
        {/* En-tête */}
        <div className="bg-[#102238] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#25D366] flex items-center justify-center text-white shadow-sm">
              <MessageSquare className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h3 id="modal-title" className="font-bold text-base sm:text-lg">
                Demande de renseignements WhatsApp
              </h3>
              <p className="text-xs text-slate-300">
                Aperçu de la liaison client pour démonstration
              </p>
            </div>
          </div>
          <button
            onClick={closeWhatsApp}
            aria-label="Fermer la boîte de dialogue"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Corps de la modale */}
        <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Avertissement simulation de démo */}
          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold block mb-0.5">
                Mode simulation active — Démonstration KAINOVA WEB
              </span>
              <p className="text-amber-800 leading-relaxed text-xs">
                Aucun faux numéro n&apos;est utilisé dans cette présentation. Le bouton génère
                automatiquement le message prérempli ci-dessous, prêt à être envoyé directement au
                numéro officiel de votre entreprise une fois configuré.
              </p>
            </div>
          </div>

          {/* Produit concerné si applicable */}
          {modalData.productName && (
            <div className="p-3 rounded-lg bg-[#F7F8F6] border border-[#E2E7EA] text-xs sm:text-sm">
              <span className="text-[#526172] block text-[11px] uppercase tracking-wider font-semibold">
                Référence concernée
              </span>
              <span className="font-bold text-[#102238]">
                {modalData.productName}
              </span>
              {modalData.productReference && (
                <span className="ml-2 px-2 py-0.5 rounded bg-[#102238] text-white text-xs font-mono">
                  {modalData.productReference}
                </span>
              )}
            </div>
          )}

          {/* Message préparé */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#526172] mb-1.5">
              Message prérempli généré pour le client
            </label>
            <div className="relative p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[#102238] text-xs sm:text-sm leading-relaxed font-sans">
              &laquo;&nbsp;{messageText}&nbsp;&raquo;
            </div>
          </div>

          {/* Action Copier */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all shadow-sm ${
                copied
                  ? "bg-emerald-600 text-white"
                  : "bg-[#102238] hover:bg-[#172F49] text-white"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Message copié dans le presse-papiers
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copier le message préparé
                </>
              )}
            </button>
          </div>

          {/* Explication technique pour le commercial / prospect */}
          <div className="pt-2 border-t border-[#E2E7EA] text-[11px] text-[#526172] space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-[#102238]">
              <Info className="w-3.5 h-3.5 text-[#E87837]" />
              <span>Intégration commerciale KAINOVA WEB</span>
            </div>
            <p>
              Pour connecter votre vrai numéro WhatsApp : renseignez simplement votre numéro dans{" "}
              <code className="px-1 py-0.5 rounded bg-slate-100 text-[#102238] font-mono">
                src/config/site.ts
              </code>
              . Le clic ouvrira alors immédiatement l&apos;application WhatsApp sur mobile ou Web.
            </p>
            <p className="text-[10px] text-slate-400 font-mono break-all pt-1">
              Lien cible standard : {simulatedUrl}
            </p>
          </div>
        </div>

        {/* Pied de modale */}
        <div className="p-4 bg-[#F7F8F6] border-t border-[#E2E7EA] flex items-center justify-between">
          <span className="text-[11px] text-[#526172] font-medium">
            {siteConfig.fictionalNotice}
          </span>
          <button
            onClick={closeWhatsApp}
            className="px-3.5 py-1.5 rounded-lg border border-[#E2E7EA] text-xs font-semibold text-[#102238] hover:bg-white transition-colors"
          >
            Fermer l&apos;aperçu
          </button>
        </div>
      </div>
    </div>
  );
}

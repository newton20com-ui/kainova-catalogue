import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, PackageSearch } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#E2E7EA] p-8 sm:p-10 text-center shadow-sm space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center mx-auto text-[#E87837]">
          <PackageSearch className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#E87837]">
            Erreur 404
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102238] tracking-tight">
            Équipement ou page introuvable
          </h1>
          <p className="text-xs sm:text-sm text-[#526172] leading-relaxed">
            La page ou la référence d&apos;équipement que vous recherchez n&apos;existe pas ou a été
            déplacée dans le catalogue.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/catalogue"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#102238] hover:bg-[#172F49] text-white shadow-xs transition-colors"
          >
            <PackageSearch className="w-4 h-4" />
            <span>Consulter le catalogue</span>
          </Link>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border border-[#E2E7EA] text-[#102238] hover:bg-slate-50 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Accueil</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

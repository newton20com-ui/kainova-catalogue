"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { Menu, X, ArrowRight, Sparkles } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E2E7EA] transition-all">
      {/* Ruban discret de mention de démonstration commerciale */}
      <div className="bg-[#102238] text-slate-200 text-[11px] sm:text-xs py-1.5 px-4 font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E87837] animate-pulse" />
            <span className="font-semibold text-white tracking-wide">
              {siteConfig.fictionalNotice}
            </span>
          </div>
          <span className="hidden md:inline-block text-slate-300 text-[11px]">
            {siteConfig.kainovaOfferNotice}
          </span>
        </div>
      </div>

      {/* Barre de navigation principale */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <Logo />

          {/* Navigation Bureau */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navigation principale">
            {siteConfig.navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? "text-[#E87837] bg-orange-50 font-bold"
                      : "text-[#102238] hover:text-[#E87837] hover:bg-slate-50"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Action WhatsApp Bureau */}
          <div className="hidden md:flex items-center gap-3">
            <WhatsAppButton
              label="Contact WhatsApp"
              variant="primary"
              className="text-xs py-2 px-3.5 shadow-sm"
            />
          </div>

          {/* Bouton Menu Mobile */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl border border-[#E2E7EA] text-[#102238] hover:bg-slate-50 focus:outline-none"
              aria-expanded={mobileMenuOpen}
              aria-label="Ouvrir le menu de navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Tiroir Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E2E7EA] bg-white animate-fade-in px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-1">
            {siteConfig.navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    active
                      ? "bg-orange-50 text-[#E87837]"
                      : "text-[#102238] hover:bg-slate-50"
                  }`}
                >
                  <span>{item.name}</span>
                  <ArrowRight className="w-4 h-4 opacity-50" />
                </Link>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-[#E2E7EA]">
            <WhatsAppButton
              label="Contacter sur WhatsApp"
              variant="primary"
              className="w-full justify-center py-3 text-sm shadow-sm"
            />
          </div>

          <div className="pt-2 text-center text-[11px] text-[#526172]">
            {siteConfig.location} — {siteConfig.fictionalNotice}
          </div>
        </div>
      )}
    </header>
  );
}

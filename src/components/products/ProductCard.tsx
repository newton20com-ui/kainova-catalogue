"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/data/products";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Tag } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  // Fallback propre en cas de blocage réseau ou image indisponible
  const fallbackImage =
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80";

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-[#E2E7EA] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:border-[#102238]/30">
      {/* Zone visuelle */}
      <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
        <Image
          src={imgError ? fallbackImage : product.image}
          alt={product.imageAlt || product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          onError={() => setImgError(true)}
          priority={product.isFeatured}
        />
        {/* Badge catégorie */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#102238]/90 text-white backdrop-blur-xs shadow-xs">
            {product.categoryName}
          </span>
        </div>
        {/* Référence interne */}
        <div className="absolute top-3 right-3">
          <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-white/95 text-[#102238] shadow-xs border border-slate-200">
            {product.reference}
          </span>
        </div>
      </div>

      {/* Contenu textuel */}
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-base sm:text-lg text-[#102238] group-hover:text-[#E87837] transition-colors line-clamp-1">
            <Link href={`/catalogue/${product.slug}`} className="focus:outline-none">
              {product.name}
            </Link>
          </h3>

          <p className="mt-2 text-xs sm:text-sm text-[#526172] line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Points clés ou spécifications rapides */}
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
            {product.specs.slice(0, 2).map((spec, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <span className="text-[#526172]">{spec.label}</span>
                <span className="font-medium text-[#102238] text-right truncate max-w-[150px]">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tarification et boutons d'action */}
        <div className="mt-5 pt-3 border-t border-[#E2E7EA] flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-wider text-[#526172] font-semibold">
              Disponibilité
            </span>
            <span className="text-xs font-bold text-[#E87837] bg-orange-50 px-2 py-0.5 rounded">
              {product.priceStatus}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href={`/catalogue/${product.slug}`}
              className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl text-xs font-bold border border-[#E2E7EA] text-[#102238] hover:bg-slate-50 transition-colors"
            >
              <span>Détails</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <WhatsAppButton
              productName={product.name}
              productReference={product.reference}
              label="WhatsApp"
              variant="primary"
              className="w-full text-xs py-2 px-2.5"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
